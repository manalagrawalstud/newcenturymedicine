import { NextResponse } from "next/server";

// Enquiry endpoint.
//
// This handler validates the submission and returns success. By default it
// simply logs the enquiry on the server (visible in your Vercel logs) so the
// site works out of the box with no secrets to configure.
//
// To receive enquiries by email, plug in a provider below. Example with Resend:
//
//   1. `npm install resend`
//   2. Add RESEND_API_KEY and CONTACT_TO_EMAIL in your Vercel project settings.
//   3. Uncomment the block marked "EMAIL DELIVERY" and remove the console.log.

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const product = String(body.product ?? body.product_label ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and message are required." },
      { status: 400 }
    );
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }

  const enquiry = { name, email, phone, product, message, receivedAt: new Date().toISOString() };

  // Default behaviour: log so nothing is lost while email is not yet configured.
  console.log("New enquiry:", enquiry);

  // --- EMAIL DELIVERY (optional) -------------------------------------------
  // import { Resend } from "resend";
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: "Website <enquiry@newcenturymedicine.com>",
  //   to: process.env.CONTACT_TO_EMAIL ?? "newcenturymedicine@gmail.com",
  //   subject: product ? `Enquiry: ${product}` : "Website enquiry",
  //   replyTo: email,
  //   text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nProduct: ${product}\n\n${message}`,
  // });
  // -------------------------------------------------------------------------

  return NextResponse.json({ ok: true });
}
