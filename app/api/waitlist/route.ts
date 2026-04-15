import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // 1. Notify you at hari@fridayai.org
    await resend.emails.send({
      from: "Friday Waitlist <waitlist@fridayai.org>",
      to: "hari@fridayai.org",
      subject: `New waitlist signup: ${email}`,
      html: `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; color: #1a1714; background: #faf9f5;">
          <p style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #9b9590; margin: 0 0 32px;">Friday AI · Waitlist</p>
          <h1 style="font-size: 28px; font-weight: 400; letter-spacing: -0.02em; margin: 0 0 12px; line-height: 1.2;">New signup.</h1>
          <p style="font-size: 16px; color: #6b6660; margin: 0 0 32px; line-height: 1.6;">Someone just joined the Friday waitlist.</p>
          <div style="background: rgba(26,23,20,0.05); border-radius: 12px; padding: 20px 24px; margin-bottom: 32px;">
            <p style="margin: 0; font-size: 11px; color: #9b9590; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 6px;">Email</p>
            <p style="margin: 0; font-size: 18px; font-weight: 500; color: #1a1714;">${email}</p>
          </div>
          <p style="font-size: 12px; color: #9b9590; margin: 0; line-height: 1.6;">
            Signed up ${new Date().toLocaleString("en-SG", { timeZone: "Asia/Singapore", dateStyle: "full", timeStyle: "short" })} (SGT)
          </p>
        </div>
      `,
    });

    // 2. Send a confirmation to the person who signed up
    await resend.emails.send({
      from: "Friday AI <waitlist@fridayai.org>",
      to: email,
      subject: "You're on the Friday waitlist.",
      html: `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; color: #1a1714; background: #faf9f5;">
          <p style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #9b9590; margin: 0 0 32px;">Friday AI</p>
          <h1 style="font-size: 36px; font-weight: 400; letter-spacing: -0.02em; margin: 0 0 16px; line-height: 1.1;">You're on<br>the list.</h1>
          <p style="font-size: 16px; color: #6b6660; margin: 0 0 32px; line-height: 1.7;">
            We'll reach out when Friday is ready for you. In the meantime — your intelligence is yours. We're just building the infrastructure to prove it.
          </p>
          <div style="border-top: 1px solid rgba(26,23,20,0.1); padding-top: 24px; margin-top: 8px;">
            <p style="font-size: 12px; color: #9b9590; margin: 0; line-height: 1.8;">
              Own your intelligence. Scale your impact. Control your future.<br>
              <strong style="color: #1a1714; font-weight: 500;">— Friday AI</strong>
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Waitlist error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
