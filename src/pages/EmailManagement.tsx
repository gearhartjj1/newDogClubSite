import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './EmailManagement.module.css';
import { useUserData } from '../context/UserDataContext';
import {
  dogClassAPI,
  emailerAPI,
  type DogClass,
  type EmailRecipient,
  type EmailRecipientGroup,
} from '../services/api';

//TODO: for email on classes it seems to take the email on the user profile not the enrollment
//It should use the one for enrollment in the event that a member uses an alternate email address...

interface GroupOption {
  id: EmailRecipientGroup;
  title: string;
  description: string;
  needsClass: boolean;
}

const GROUP_OPTIONS: GroupOption[] = [
  {
    id: 'active-members',
    title: '📣 Active Members',
    description: 'General club updates sent to all active members.',
    needsClass: false,
  },
  {
    id: 'all-contacts',
    title: '👥 All Contacts',
    description: 'Everyone in the system with an email address on file.',
    needsClass: false,
  },
  {
    id: 'class-enrollees',
    title: '📚 Class Enrollees',
    description: 'Class updates sent to everyone enrolled in a specific class.',
    needsClass: true,
  },
  {
    id: 'unpaid-enrollees',
    title: '💳 Unpaid Enrollees',
    description: 'Payment reminders for enrollees in a class who have not paid.',
    needsClass: true,
  },
];

export default function EmailManagement() {
  const navigate = useNavigate();
  const { userData, isLoading } = useUserData();

  const [classes, setClasses] = useState<DogClass[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<EmailRecipientGroup>('active-members');
  const [selectedClassId, setSelectedClassId] = useState('');
  const [recipients, setRecipients] = useState<EmailRecipient[] | null>(null);
  const [isLoadingRecipients, setIsLoadingRecipients] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const groupOption = GROUP_OPTIONS.find((g) => g.id === selectedGroup)!;
  const classId = groupOption.needsClass && selectedClassId ? Number(selectedClassId) : undefined;
  const classSelectionMissing = groupOption.needsClass && !selectedClassId;

  // Redirect non-admins away from this page
  useEffect(() => {
    if (!isLoading && (!userData || !userData.isAdmin)) {
      navigate(userData ? '/profile' : '/login');
    }
  }, [isLoading, userData, navigate]);

  // Load class list for class-based groups
  useEffect(() => {
    if (!userData?.isAdmin) return;
    dogClassAPI
      .getAll()
      .then(setClasses)
      .catch((err) => console.error('Error fetching classes:', err));
  }, [userData]);

  // Reset the recipient preview when the target group changes
  useEffect(() => {
    setRecipients(null);
    setError('');
    setSuccessMessage('');
  }, [selectedGroup, selectedClassId]);

  const handleLoadRecipients = async () => {
    if (classSelectionMissing) {
      setError('Please select a class first.');
      return;
    }
    setIsLoadingRecipients(true);
    setError('');
    setSuccessMessage('');
    try {
      const data = await emailerAPI.getRecipients(selectedGroup, classId);
      setRecipients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recipients');
    } finally {
      setIsLoadingRecipients(false);
    }
  };

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (classSelectionMissing) {
      setError('Please select a class first.');
      return;
    }
    const recipientCount = recipients?.length;
    const confirmText = recipientCount != null
      ? `Send this email to ${recipientCount} recipient${recipientCount === 1 ? '' : 's'}?`
      : `Send this email to all recipients in "${groupOption.title.replace(/^\S+\s/, '')}"?`;
    if (!window.confirm(confirmText)) return;

    setIsSending(true);
    setError('');
    setSuccessMessage('');
    try {
      const result = await emailerAPI.send({
        group: selectedGroup,
        classId,
        subject,
        message,
      });
      setSuccessMessage(`Email sent to ${result.sentCount} recipient${result.sentCount === 1 ? '' : 's'}.`);
      setSubject('');
      setMessage('');
      setRecipients(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send emails');
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading || !userData?.isAdmin) {
    return <p>Loading...</p>;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>📧 Email Members</h1>
          <p>Send club updates, class updates, or payment reminders from the club email.</p>
        </div>
        <Link to="/profile" className={styles.backLink}>← Back to Profile</Link>
      </header>

      <form onSubmit={handleSend}>
        <section className={styles.section}>
          <h2>1. Choose Recipients</h2>
          <div className={styles.groupOptions}>
            {GROUP_OPTIONS.map((option) => (
              <label
                key={option.id}
                className={`${styles.groupOption} ${selectedGroup === option.id ? styles.groupOptionSelected : ''}`}
              >
                <input
                  type="radio"
                  name="recipientGroup"
                  value={option.id}
                  checked={selectedGroup === option.id}
                  onChange={() => setSelectedGroup(option.id)}
                />
                <span>
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </span>
              </label>
            ))}
          </div>

          {groupOption.needsClass && (
            <div className={styles.formGroup}>
              <label htmlFor="classSelect">Class</label>
              <select
                id="classSelect"
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
              >
                <option value="">-- Select a class --</option>
                {classes.map((dogClass) => (
                  <option key={dogClass.ID} value={dogClass.ID}>
                    {dogClass.Session} — {dogClass.Class} ({dogClass.Day} {dogClass.Time})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className={styles.recipientSummary}>
            <button
              type="button"
              onClick={handleLoadRecipients}
              disabled={isLoadingRecipients || classSelectionMissing}
              className={styles.secondaryButton}
            >
              {isLoadingRecipients ? 'Loading...' : 'Preview Recipients'}
            </button>
            {recipients !== null && (
              <span className={styles.recipientCount}>
                {recipients.length} recipient{recipients.length === 1 ? '' : 's'}
              </span>
            )}
          </div>

          {recipients !== null && recipients.length > 0 && (
            <ul className={styles.recipientList}>
              {recipients.map((recipient) => (
                <li key={recipient.email}>
                  {recipient.name} — {recipient.email}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={styles.section}>
          <h2>2. Compose Email</h2>
          <div className={styles.formGroup}>
            <label htmlFor="emailSubject">Subject</label>
            <input
              type="text"
              id="emailSubject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter email subject"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="emailMessage">Message</label>
            <textarea
              id="emailMessage"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message..."
              required
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}
          {successMessage && <div className={styles.success}>{successMessage}</div>}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSending || classSelectionMissing}
          >
            {isSending ? 'Sending...' : 'Send Email'}
          </button>
        </section>
      </form>
    </div>
  );
}
