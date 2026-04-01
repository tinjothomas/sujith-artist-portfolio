import { NextResponse } from 'next/server'
import sgMail from '@sendgrid/mail'

// Assuming SENDGRID_API_KEY and CONTACT_EMAIL are set in .env
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || ''
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'sales@coredes.io'

sgMail.setApiKey(SENDGRID_API_KEY)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (!SENDGRID_API_KEY) {
      console.warn('SENDGRID_API_KEY is not set. Simulating success.')
      return NextResponse.json({ success: true, simulated: true })
    }

    const msg = {
      to: CONTACT_EMAIL,
      from: CONTACT_EMAIL, // For Sendgrid to work properly, 'from' should usually be a verified sender in your account
      replyTo: email,
      subject: subject || `New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="font-weight: normal;">New Enquiry from Website</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ''}
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    }

    await sgMail.send(msg)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error sending email:', error)
    if (error.response) {
      console.error('SendGrid Error Details:', error.response.body)
    }
    return NextResponse.json(
      { error: 'Failed to send message', details: error.response?.body || error.message },
      { status: 500 }
    )
  }
}
