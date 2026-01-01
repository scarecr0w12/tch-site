import fs from 'fs';
import path from 'path';

interface ContactSubmission {
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
}

interface StoredSubmission extends ContactSubmission {
  id: number;
  created_at: string;
  read_at: string | null;
  replied_at: string | null;
}

interface ContactsData {
  nextId: number;
  submissions: StoredSubmission[];
}

// Get data file path from environment or use default
const dataPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'contacts.json');

// Ensure data directory exists
function ensureDataDir(): void {
  const dir = path.dirname(dataPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Read data from JSON file
function readData(): ContactsData {
  ensureDataDir();
  try {
    if (fs.existsSync(dataPath)) {
      const content = fs.readFileSync(dataPath, 'utf-8');
      return JSON.parse(content);
    }
  } catch (error) {
    console.error('Error reading contacts data:', error);
  }
  return { nextId: 1, submissions: [] };
}

// Write data to JSON file
function writeData(data: ContactsData): void {
  ensureDataDir();
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
}

// Save a contact form submission
export async function saveContactSubmission(data: ContactSubmission): Promise<number> {
  const contactsData = readData();

  const newSubmission: StoredSubmission = {
    id: contactsData.nextId,
    ...data,
    created_at: new Date().toISOString(),
    read_at: null,
    replied_at: null,
  };

  contactsData.submissions.unshift(newSubmission);
  contactsData.nextId += 1;

  writeData(contactsData);
  return newSubmission.id;
}

// Get all contact submissions (for admin purposes)
export async function getContactSubmissions(limit = 50, offset = 0): Promise<StoredSubmission[]> {
  const contactsData = readData();
  return contactsData.submissions.slice(offset, offset + limit);
}

// Mark a submission as read
export async function markSubmissionAsRead(id: number): Promise<void> {
  const contactsData = readData();
  const submission = contactsData.submissions.find(s => s.id === id);
  if (submission) {
    submission.read_at = new Date().toISOString();
    writeData(contactsData);
  }
}

// Mark a submission as replied
export async function markSubmissionAsReplied(id: number): Promise<void> {
  const contactsData = readData();
  const submission = contactsData.submissions.find(s => s.id === id);
  if (submission) {
    submission.replied_at = new Date().toISOString();
    writeData(contactsData);
  }
}

// Get unread submissions count
export async function getUnreadCount(): Promise<number> {
  const contactsData = readData();
  return contactsData.submissions.filter(s => s.read_at === null).length;
}

