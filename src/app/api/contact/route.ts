import { NextResponse } from "next/server";

const email = "neerajkumar75260@gmail.com";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };

  if (!body.name || !body.email || !body.subject || !body.message) {
    return NextResponse.json(
      { message: "Please fill in every field before sending." },
      { status: 400 }
    );
  }

  const subject = encodeURIComponent(`Portfolio Inquiry: ${body.subject}`);
  const content = encodeURIComponent(
    `Name: ${body.name}\nEmail: ${body.email}\n\n${body.message}`
  );

  return NextResponse.json({
    message: "Opening your email app with a ready-to-send draft.",
    mailtoUrl: `mailto:${email}?subject=${subject}&body=${content}`
  });
}
