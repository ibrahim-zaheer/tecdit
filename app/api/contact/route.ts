import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, businessName, helpType, message } = body;

    // Server-side validation check
    if (!name || !email || !phone || !helpType) {
      return NextResponse.json(
        { success: false, message: "Missing required contact fields." },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json(
        { success: false, message: "Server configuration issue: Web3Forms access key is missing." },
        { status: 500 }
      );
    }

    // Forward form data to Web3Forms endpoint securely from server
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        phone,
        subject: `New TECDIT Lead: ${name} (${businessName || "No Business"})`,
        from_name: "TECDIT Contact Router",
        message: `
Contact Lead Form Details:
----------------------------------------
Name: ${name}
Business: ${businessName || "Not provided"}
Email: ${email}
Phone: ${phone}
Service Needed: ${helpType}

Message:
${message || "No custom message provided."}
        `,
      }),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { success: false, message: result.message || "Failed to route lead submission to Web3Forms." },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error("Secure Form Submit Router Error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected internal server error occurred." },
      { status: 500 }
    );
  }
}
