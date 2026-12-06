import express, { Request, Response, NextFunction } from 'express';
import pool from '../config/database.js';
import emailServiceResend from '../config/emailServiceResend.js';

const router = express.Router();

// Require a logged-in admin for all emailer endpoints
const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session.user) {
    return res.status(401).json({ success: false, error: 'Not authenticated' });
  }
  if (!req.session.user.isAdmin) {
    return res.status(403).json({ success: false, error: 'Admin access required' });
  }
  next();
};

router.use(requireAdmin);

export type RecipientGroup = 'active-members' | 'all-contacts' | 'class-enrollees' | 'unpaid-enrollees';

interface Recipient {
  id: number;
  name: string;
  email: string;
}

// Build the deduped recipient list for a group
async function getRecipients(group: RecipientGroup, classId?: number): Promise<Recipient[]> {
  let rows: any[] = [];

  switch (group) {
    case 'active-members': {
      // Active members have role '1' in the comma-separated CourseList
      const [result]: any = await pool.query(
        `SELECT Family AS id, CONCAT(FirstName, ' ', LastName) AS name, Email AS email
         FROM Teacher
         WHERE Email IS NOT NULL AND Email <> ''
           AND FIND_IN_SET('1', REPLACE(CourseList, ' ', ''))
         ORDER BY LastName, FirstName`
      );
      rows = result;
      break;
    }
    case 'all-contacts': {
      const [result]: any = await pool.query(
        `SELECT Family AS id, CONCAT(FirstName, ' ', LastName) AS name, Email AS email
         FROM Teacher
         WHERE Email IS NOT NULL AND Email <> ''
         ORDER BY LastName, FirstName`
      );
      rows = result;
      break;
    }
    case 'class-enrollees': {
      if (!classId) throw new Error('classId is required for class-enrollees');
      // Exclude cancelled enrollments (PayMethod 9)
      const [result]: any = await pool.query(
        `SELECT t.Family AS id, CONCAT(t.FirstName, ' ', t.LastName) AS name, t.Email AS email
         FROM Enrollment e
         INNER JOIN Teacher t ON t.Family = e.PID
         WHERE e.SID = ? AND e.PayMethod <> 9
           AND t.Email IS NOT NULL AND t.Email <> ''
         ORDER BY t.LastName, t.FirstName`,
        [classId]
      );
      rows = result;
      break;
    }
    case 'unpaid-enrollees': {
      if (!classId) throw new Error('classId is required for unpaid-enrollees');
      // Unpaid, non-waitlisted, non-cancelled enrollments for the class
      const [result]: any = await pool.query(
        `SELECT t.Family AS id, CONCAT(t.FirstName, ' ', t.LastName) AS name, t.Email AS email
         FROM Enrollment e
         INNER JOIN Teacher t ON t.Family = e.PID
         LEFT JOIN Payment p ON p.FamilyId = e.ID
         WHERE e.SID = ? AND e.PayMethod NOT IN (7, 9)
           AND (e.PaidYN IS NULL OR e.PaidYN NOT IN ('1', 'Y'))
           AND t.Email IS NOT NULL AND t.Email <> ''
         GROUP BY e.ID
         HAVING COALESCE(SUM(p.AmtPaid), 0) = 0
         ORDER BY t.LastName, t.FirstName`,
        [classId]
      );
      rows = result;
      break;
    }
    default:
      throw new Error('Unknown recipient group');
  }

  // Dedupe by email (a family may have multiple enrollments)
  const seen = new Set<string>();
  const recipients: Recipient[] = [];
  for (const row of rows) {
    const email = String(row.email).trim().toLowerCase();
    if (!seen.has(email)) {
      seen.add(email);
      recipients.push({ id: row.id, name: row.name, email: row.email });
    }
  }
  return recipients;
}

const VALID_GROUPS: RecipientGroup[] = ['active-members', 'all-contacts', 'class-enrollees', 'unpaid-enrollees'];

function parseGroupParams(groupRaw: unknown, classIdRaw: unknown) {
  const group = typeof groupRaw === 'string' ? (groupRaw as RecipientGroup) : undefined;
  if (!group || !VALID_GROUPS.includes(group)) {
    return { error: 'A valid group is required' };
  }
  let classId: number | undefined;
  if (group === 'class-enrollees' || group === 'unpaid-enrollees') {
    classId = Number(classIdRaw);
    if (!classIdRaw || isNaN(classId)) {
      return { error: 'A valid classId is required for this group' };
    }
  }
  return { group, classId };
}

// Preview the recipient list for a group
router.get('/recipients', async (req: Request, res: Response) => {
  try {
    const parsed = parseGroupParams(req.query.group, req.query.classId);
    if (parsed.error) {
      return res.status(400).json({ success: false, error: parsed.error });
    }
    const recipients = await getRecipients(parsed.group!, parsed.classId);
    res.json({ success: true, data: recipients });
  } catch (error) {
    console.error('Error fetching email recipients:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch recipients' });
  }
});

function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildEmailHtml(message: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <h2 style="color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">Keystone Canine Training Club</h2>
      <div style="padding: 10px 0; white-space: pre-wrap;">${escapeHtml(message)}</div>
      <p style="margin-top: 30px; font-size: 12px; color: #888;">
        This email was sent by the Keystone Canine Training Club. Please do not reply to this email.
      </p>
    </div>`;
}

// Send an email to all recipients in a group
router.post('/send', async (req: Request, res: Response) => {
  try {
    const { subject, message } = req.body;
    if (typeof subject !== 'string' || !subject.trim()) {
      return res.status(400).json({ success: false, error: 'Subject is required' });
    }
    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    const parsed = parseGroupParams(req.body.group, req.body.classId);
    if (parsed.error) {
      return res.status(400).json({ success: false, error: parsed.error });
    }

    const recipients = await getRecipients(parsed.group!, parsed.classId);
    if (recipients.length === 0) {
      return res.status(400).json({ success: false, error: 'No recipients found for this group' });
    }

    const html = buildEmailHtml(message.trim());

    // Resend batch endpoint accepts at most 100 emails per call
    const BATCH_SIZE = 100;
    for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
      const chunk = recipients.slice(i, i + BATCH_SIZE).map((r) => r.email);
      await emailServiceResend.sendBatchEmails(chunk, subject.trim(), html);
    }

    console.log(`Admin ${req.session.user?.id} sent "${subject.trim()}" to ${recipients.length} recipients (group: ${parsed.group})`);
    res.json({ success: true, data: { sentCount: recipients.length } });
  } catch (error) {
    console.error('Error sending group email:', error);
    res.status(500).json({ success: false, error: 'Failed to send emails' });
  }
});

export default router;
