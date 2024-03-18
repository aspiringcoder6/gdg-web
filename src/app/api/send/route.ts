import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import EmailTemplate from "@/app/comp/EmailTemplate/EmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const data = await req.json();

  try {
    const sender_home = await resend.emails.send({
      from: "GDSC-HUST Homepage <noreply_gdsc_hust@resend.dev>",
      to: ["minhhaihoang2312@gmail.com"],
      subject: `New message from ${data.name}`,
      react: EmailTemplate({
        reportHome: true,
        client: data,
      }),
    });

    const sender_client = await resend.emails.send({
      from: "GDSC-HUST Homepage <noreply_gdsc_hust@resend.dev>",
      to: ["minhhaihoang2312@gmail.com"],
      subject: `New message from ${data.name}`,
      react: EmailTemplate({
        reportHome: false,
        client: data,
      }),
    });

    if (sender_home.error === null && sender_client.error === null) {
      return NextResponse.json(
        {
          message: "Email sent successfully",
          error: null,
          error_state: false,
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        {
          message: "Cannot send email",
          error: sender_home.error || sender_client.error,
          error_state: true,
        },
        { status: 500 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        message: "Cannot send email",
        error: error,
        error_state: true,
      },
      { status: 500 }
    );
  }
}
