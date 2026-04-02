import { NextResponse } from 'next/server'
import formData from 'form-data'
import Mailgun from 'mailgun.js'

// Environment variables
const MAILGUN_API_KEY = process.env.MAILGUN_API_KEY || ''
const MAILGUN_DOMAIN = process.env.MAILGUN_DOMAIN || ''
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'sujithnavam@gmail.com'
const CONTACT_EMAIL_CC = process.env.CONTACT_EMAIL_CC || 'sales@coredes.io'

// Initialize Mailgun client
const mailgun = new Mailgun(formData)
const mg = mailgun.client({
  username: 'api',
  key: MAILGUN_API_KEY,
  // url: 'https://api.eu.mailgun.net' // Uncomment if you are using an EU region domain
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (!MAILGUN_API_KEY || !MAILGUN_DOMAIN) {
      console.warn('Mailgun credentials are not set. Simulating success.')
      return NextResponse.json({ success: true, simulated: true })
    }

    const messageData = {
      from: `Website Enquiry <postmaster@${MAILGUN_DOMAIN}>`, // Must be a verified domain or sandbox domain
      to: [CONTACT_EMAIL],
      'h:Reply-To': email,
      cc: [CONTACT_EMAIL_CC],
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

    await mg.messages.create(MAILGUN_DOMAIN, messageData)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error sending email:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to send message', 
        details: error.details || error.message 
      },
      { status: 500 }
    )
  }
}
