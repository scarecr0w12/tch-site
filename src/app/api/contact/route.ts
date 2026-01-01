import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { saveContactSubmission } from '@/lib/db';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate form data
function validateFormData(data: ContactFormData): string | null {
  if (!data.name || data.name.trim().length < 2) {
    return 'Name must be at least 2 characters';
  }
  if (!data.email || !isValidEmail(data.email)) {
    return 'Please provide a valid email address';
  }
  if (!data.subject || data.subject.trim().length === 0) {
    return 'Please select a subject';
  }
  if (!data.message || data.message.trim().length < 10) {
    return 'Message must be at least 10 characters';
  }
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json();

    // Validate form data
    const validationError = validateFormData(data);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    // Save to database
    try {
      await saveContactSubmission({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone?.trim() || null,
        subject: data.subject.trim(),
        message: data.message.trim(),
      });
    } catch (dbError) {
      console.error('Database error:', dbError);
      // Continue even if database save fails - email is more important
    }

    // Send email notification
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587');
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const contactEmail = process.env.CONTACT_EMAIL || 'support@thecorehosting.net';

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const subjectMap: Record<string, string> = {
        sales: 'Sales Inquiry',
        support: 'Technical Support',
        billing: 'Billing Question',
        other: 'General Inquiry',
      };

      const emailSubject = `[Contact Form] ${subjectMap[data.subject] || data.subject} from ${data.name}`;

      await transporter.sendMail({
        from: `"The Core Hosting Website" <${smtpUser}>`,
        to: contactEmail,
        replyTo: data.email,
        subject: emailSubject,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subjectMap[data.subject] || data.subject}</p>
          <hr />
          <h3>Message:</h3>
          <p>${data.message.replace(/\n/g, '<br>')}</p>
        `,
        text: `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Subject: ${subjectMap[data.subject] || data.subject}

Message:
${data.message}
        `,
      });
    } else {
      console.warn('SMTP not configured - email not sent');
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

