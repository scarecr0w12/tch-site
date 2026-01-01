import Database from 'better-sqlite3';
import path from 'path';

interface ContactSubmission {
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
}

// Get database path from environment or use default
const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'contacts.db');

// Ensure data directory exists
function ensureDataDir() {
  const fs = require('fs');
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Initialize database with schema
function initializeDatabase(): Database.Database {
  ensureDataDir();
  const db = new Database(dbPath);
  
  // Create contacts table if it doesn't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      read_at DATETIME,
      replied_at DATETIME
    )
  `);

  // Create index on email for faster lookups
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_contact_email ON contact_submissions(email)
  `);

  return db;
}

// Get database instance (singleton pattern)
let dbInstance: Database.Database | null = null;

function getDatabase(): Database.Database {
  if (!dbInstance) {
    dbInstance = initializeDatabase();
  }
  return dbInstance;
}

// Save a contact form submission
export async function saveContactSubmission(data: ContactSubmission): Promise<number> {
  const db = getDatabase();
  
  const stmt = db.prepare(`
    INSERT INTO contact_submissions (name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(data.name, data.email, data.phone, data.subject, data.message);
  return result.lastInsertRowid as number;
}

// Get all contact submissions (for admin purposes)
export async function getContactSubmissions(limit = 50, offset = 0) {
  const db = getDatabase();
  
  const stmt = db.prepare(`
    SELECT * FROM contact_submissions
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `);
  
  return stmt.all(limit, offset);
}

// Mark a submission as read
export async function markSubmissionAsRead(id: number): Promise<void> {
  const db = getDatabase();
  
  const stmt = db.prepare(`
    UPDATE contact_submissions
    SET read_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  stmt.run(id);
}

// Mark a submission as replied
export async function markSubmissionAsReplied(id: number): Promise<void> {
  const db = getDatabase();
  
  const stmt = db.prepare(`
    UPDATE contact_submissions
    SET replied_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  stmt.run(id);
}

// Get unread submissions count
export async function getUnreadCount(): Promise<number> {
  const db = getDatabase();
  
  const stmt = db.prepare(`
    SELECT COUNT(*) as count FROM contact_submissions
    WHERE read_at IS NULL
  `);
  
  const result = stmt.get() as { count: number };
  return result.count;
}

