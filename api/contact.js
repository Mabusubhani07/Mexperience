import nodemailer from 'nodemailer'

const OWNER_EMAIL = process.env.STUDIO_OWNER_EMAIL || '01.mabhusubhani@gmail.com'

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildHtmlEmail({ name, email, service, budget, description, submittedAt }) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f5efe6; color: #1c1815; border-radius: 12px;">
      <div style="border-bottom: 2px solid #a65830; padding-bottom: 14px; margin-bottom: 20px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #a65830; font-weight: 700;">Maab Tech Studio · New Project Enquiry</p>
        <h2 style="margin: 6px 0 0; font-size: 22px; color: #1c1815;">${escapeHtml(service)}</h2>
      </div>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #5f554c; width: 110px;"><strong>From:</strong></td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5f554c;"><strong>Email:</strong></td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #a65830;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 6px 0; color: #5f554c;"><strong>Service:</strong></td><td style="padding: 6px 0;">${escapeHtml(service)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5f554c;"><strong>Budget:</strong></td><td style="padding: 6px 0;">${escapeHtml(budget)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5f554c;"><strong>Received:</strong></td><td style="padding: 6px 0;">${escapeHtml(submittedAt)}</td></tr>
      </table>
      <div style="background: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid rgba(28,24,21,0.12);">
        <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: #5f554c;"><strong>Project Brief</strong></p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(description)}</p>
      </div>
      <p style="margin: 18px 0 0; font-size: 12px; color: #5f554c;">Reply directly to this email to respond to ${escapeHtml(name)} (${escapeHtml(email)}).</p>
    </div>
  `
}

export async function POST(request) {
  try {
    const body = await request.json()
    const name = String(body?.name || '').trim()
    const email = String(body?.email || '').trim()
    const service = String(body?.service || 'General Enquiry').trim()
    const budget = String(body?.budget || 'Prefer to discuss').trim()
    const description = String(body?.description || '').trim()

    if (!name || !email || !description) {
      return Response.json(
        { ok: false, error: 'Name, email, and project description are required.' },
        { status: 400 }
      )
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ ok: false, error: 'Invalid email address.' }, { status: 400 })
    }

    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
    const subject = `New Enquiry — ${service} (${name})`
    const textBody = [
      `New Project Enquiry for Maab Tech Studio`,
      `----------------------------------------`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      `Received: ${submittedAt}`,
      ``,
      `Project Brief:`,
      description,
    ].join('\n')

    const htmlBody = buildHtmlEmail({ name, email, service, budget, description, submittedAt })

    // Tier 1: Resend API (recommended — set RESEND_API_KEY in Vercel)
    if (process.env.RESEND_API_KEY) {
      const fromAddress = process.env.RESEND_FROM_EMAIL || 'Maab Tech Studio <onboarding@resend.dev>'
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [OWNER_EMAIL],
          reply_to: email,
          subject,
          html: htmlBody,
          text: textBody,
        }),
      })

      if (resendRes.ok) {
        return Response.json({ ok: true, provider: 'resend' })
      }
    }

    // Tier 2: Direct Gmail SMTP via Nodemailer (set GMAIL_APP_PASSWORD in Vercel)
    if (process.env.GMAIL_APP_PASSWORD) {
      const gmailUser = process.env.GMAIL_USER || OWNER_EMAIL
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      })

      await transporter.sendMail({
        from: `"Maab Tech Studio" <${gmailUser}>`,
        to: OWNER_EMAIL,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      })

      return Response.json({ ok: true, provider: 'gmail-smtp' })
    }

    // Tier 3: Zero-config FormSubmit AJAX relay straight to OWNER_EMAIL
    const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(OWNER_EMAIL)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://maabtechstudio.vercel.app',
        Referer: 'https://maabtechstudio.vercel.app/',
      },
      body: JSON.stringify({
        name,
        email,
        service,
        budget,
        message: description,
        _subject: subject,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
      }),
    })

    if (formSubmitRes.ok) {
      return Response.json({ ok: true, provider: 'formsubmit' })
    }

    return Response.json(
      { ok: false, error: 'Email delivery service unavailable. Please use Email or WhatsApp directly.' },
      { status: 502 }
    )
  } catch (err) {
    return Response.json(
      { ok: false, error: err?.message || 'Unexpected error sending email.' },
      { status: 500 }
    )
  }
}
