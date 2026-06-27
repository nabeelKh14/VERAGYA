import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, contactNumber, serviceRequired } = body;

    if (!name || !email || !serviceRequired) {
      return NextResponse.json(
        { error: "Name, email, and service are required" },
        { status: 400 }
      );
    }

    const portalId = process.env.HUBSPOT_PORTAL_ID;
    const formGuid = process.env.HUBSPOT_FORM_GUID;

    if (!portalId || !formGuid) {
      return NextResponse.json(
        { error: "HubSpot is not configured" },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: [
            { name: "name", value: name },
            { name: "email", value: email },
            { name: "phone", value: contactNumber },
            { name: "service_required", value: serviceRequired },
          ],
          context: {
            pageUri: request.headers.get("referer") || "",
            pageName: "Veragya Contact Form",
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HubSpot responded with ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 }
    );
  }
}
