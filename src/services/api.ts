// API service for frontend to communicate with backend

const API_URL = import.meta.env.VITE_API_URL || '/api';

// Common fetch options to include session cookie with every request
const fetchOptions: RequestInit = {
  credentials: 'include',
};

export interface ClassRate {
  Id: number;
  MemberRate: string;
  NonMemberRate: string;
  Name: string;
}

export interface DogClass {
  Class: string,
  ClassCode: string,
  Code: string,
  CurDog: string,
  Day: string,//TODO: should be an enum
  ID: number,
  Instructors: string,
  MaxDog: number,
  Prerequisites: string,
  Rate: number,//TODO: probably should be an enum
  Room: string, //TODO: probably should be an enum
  Session: string,
  Start: string, //TODO: should be a Date but the data looks sketchy
  Time: string //TODO: should be a Time but the data looks sketchy
  DogsInClass: number;
  DogName: string;
  }

// Dog Classes API
//TODO: clean up this to format data from database from json to list of objects
export const dogClassAPI = {
  remove: async (classId: number) => {
    const response = await fetch(`${API_URL}/dog-classes/classes/${classId}`, {
      ...fetchOptions,
      method: 'DELETE',
    });
    return response.json();
  },
  
  getAll: async () => {
    const response = await fetch(`${API_URL}/dog-classes`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch dog classes');
    const data = await response.json();
    return data[0] as DogClass[];
  },

  getById: async (id: number) => {
    const response = await fetch(`${API_URL}/dog-classes/${id}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch dog class');
    return response.json();
  },

  create: async (dogClassData: any) => {
    const response = await fetch(`${API_URL}/dog-classes`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dogClassData),
    });
    return response.json();
  },

  createNewClass: async (classData: any) => {
    const response = await fetch(`${API_URL}/dog-classes/classes`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(classData),
    });
    return response.json();
  },

  updateClass: async (classId: number, classData: any) => {
    const response = await fetch(`${API_URL}/dog-classes/classes/${classId}`, {
      ...fetchOptions,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(classData),
    });
    return response.json();
  },

  getByUserId: async (userId: number) => {
    const response = await fetch(`${API_URL}/dog-classes/user/${userId}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch user dog classes');
    const data = await response.json();
    return data[0] as DogClass[];
  },

  getArchivedByUserId: async (userId: number) => {
    const response = await fetch(`${API_URL}/dog-classes/user/${userId}/archived`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch archived user dog classes');
    const data = await response.json();
    return data[0] as DogClass[];
  },

  getSessionStatus: async () => {
    const response = await fetch(`${API_URL}/dog-classes/session-status`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch session status');
    return response.json();
  },

  getClassRates: async () => {
    const response = await fetch(`${API_URL}/dog-classes/rates`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch class rates');
    const data = await response.json();
    const formattedData: ClassRate[] = data[0].map((rate: any) => ({
      Id: rate.Id,
      MemberRate: rate.Member,
      NonMemberRate: rate['Non-Member'],
      Name: rate.Name,
    } as ClassRate));
    return formattedData;
  }
};

export const paymentsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/payments`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch payments');
    return response.json();
  },

  getByUserId: async (userId: number) => {
    const response = await fetch(`${API_URL}/payments/user/${userId}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch payments for user');
    return response.json();
  },
  create: async (paymentData: any) => {
    const response = await fetch(`${API_URL}/payments`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paymentData),
    });
    return response.json();
  },

  // Admin: fetch full enrollment details by enrollment ID
  adminGetEnrollment: async (enrollmentId: number) => {
    const response = await fetch(`${API_URL}/payments/admin/enrollment/${enrollmentId}`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to fetch enrollment');
    return data.data;
  },

  // Admin: list all distinct class sessions
  adminGetSessions: async () => {
    const response = await fetch(`${API_URL}/payments/admin/sessions`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to fetch sessions');
    return data.data as string[];
  },

  // Admin: all enrollment data for a given session
  adminGetSessionEnrollments: async (session: string) => {
    const response = await fetch(`${API_URL}/payments/admin/session-enrollments?session=${encodeURIComponent(session)}`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to fetch session enrollments');
    return data.data as SessionEnrollment[];
  },
}

export interface SessionEnrollment {
  EnrollmentID: number;
  PID: number;
  PayMethod: number | string;
  PaidYN: string;
  MemberYN: string;
  DogName: string;
  FirstName: string | null;
  LastName: string | null;
  Email: string | null;
  Phone: string | null;
  Class: string;
  Code: string | null;
  Day: string;
  Time: string;
  Instructors: string;
  Rate: number;
  AmtPaid: number | null;
  CheckNo: string | null;
}

// Classes API
export const classesAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/classes`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch classes');
    return response.json();
  },

  getById: async (id: number) => {
    const response = await fetch(`${API_URL}/classes/${id}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch class');
    return response.json();
  },

  create: async (classData: any) => {
    const response = await fetch(`${API_URL}/classes`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(classData),
    });
    if (!response.ok) throw new Error('Failed to create class');
    return response.json();
  },
};

// Signups API
export const signupsAPI = {
  create: async (signupData: any) => {
    const response = await fetch(`${API_URL}/signups`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(signupData),
    });
    if (!response.ok) throw new Error('Failed to create signup');
    return response.json();
  },

  getByEmail: async (email: string) => {
    const response = await fetch(`${API_URL}/signups/email/${email}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch signups');
    return response.json();
  },

  getByClass: async (classId: number) => {
    const response = await fetch(`${API_URL}/signups/class/${classId}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch signups');
    return response.json();
  },
};

// Verify the connection is secure before sending credentials
function assertSecureConnection(): void {
  if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    throw new Error('Secure connection (HTTPS) is required for authentication. Please access this site over HTTPS.');
  }
}

// Sign In API
export const signinAPI = {
  signin: async (username: string, password: string) => {
    assertSecureConnection();
    const response = await fetch(`${API_URL}/signin`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Sign in failed');
    }
    return data;
  },

  // Check current session - returns user if authenticated
  me: async () => {
    const response = await fetch(`${API_URL}/signin/me`, fetchOptions);
    const data = await response.json();
    if (!response.ok) {
      return null;
    }
    return data.user;
  },

  // Destroy session server-side
  logout: async () => {
    const response = await fetch(`${API_URL}/signin/logout`, {
      ...fetchOptions,
      method: 'POST',
    });
    return response.json();
  },
};

// User Data API
export const userDataAPI = {
  updateProfile: async (profile: { firstName: string; lastName: string; email: string; phone: string }) => {
    const response = await fetch(`${API_URL}/user-data/profile`, {
      ...fetchOptions,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to update profile');
    }
    return data;
  },
};

// Member Dogs API
export const memberDogsAPI = {
  getByFamilyId: async (familyId: number) => {
    const response = await fetch(`${API_URL}/member-dogs/${familyId}`, fetchOptions);
    if (!response.ok) throw new Error('Failed to fetch member dogs');
    return response.json();
  },

  add: async (familyId: number, dogName: string, dogBreed: string, dogAge: string) => {
    const response = await fetch(`${API_URL}/member-dogs`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ familyId, dogName, dogBreed, dogAge }),
    });
    if (!response.ok) throw new Error('Failed to add dog');
    return response.json();
  },

  remove: async (dogId: number) => {
    const response = await fetch(`${API_URL}/member-dogs/${dogId}`, {
      ...fetchOptions,
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) throw new Error('Failed to remove dog');
    return response.json();
  },
};

export interface Member {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  security?: number;
  isActiveMember?: boolean;
}

// Members API (admin only)
export const membersAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/members`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to fetch members');
    return data.data as Member[];
  },

  getById: async (memberId: number) => {
    const response = await fetch(`${API_URL}/members/${memberId}`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to fetch member');
    return data.data as Member;
  },

  searchByLastName: async (lastName: string) => {
    const response = await fetch(`${API_URL}/members/search?lastName=${encodeURIComponent(lastName)}`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to search members');
    return data.data as Member[];
  },

  add: async (member: {
    firstName: string;
    lastName: string;
    email: string;
    homePhone: string;
    workPhone: string;
    cellPhone: string;
    address: string;
    cityStZip: string;
    comment1: string;
    comment2: string;
  }) => {
    const response = await fetch(`${API_URL}/members`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to add member');
    return data;
  },
};

export type EmailRecipientGroup = 'active-members' | 'all-contacts' | 'class-enrollees' | 'unpaid-enrollees';

export interface EmailRecipient {
  id: number;
  name: string;
  email: string;
}

export const emailerAPI = {
  getRecipients: async (group: EmailRecipientGroup, classId?: number) => {
    const params = new URLSearchParams({ group });
    if (classId != null) params.set('classId', String(classId));
    const response = await fetch(`${API_URL}/emailer/recipients?${params}`, fetchOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to fetch recipients');
    return data.data as EmailRecipient[];
  },

  send: async (payload: { group: EmailRecipientGroup; classId?: number; subject: string; message: string }) => {
    const response = await fetch(`${API_URL}/emailer/send`, {
      ...fetchOptions,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to send emails');
    return data.data as { sentCount: number };
  },
};

export default { dogClassAPI, classesAPI, signupsAPI, memberDogsAPI };