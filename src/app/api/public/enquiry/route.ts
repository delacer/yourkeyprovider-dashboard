import { NextResponse } from "next/server";
import { createJob } from "@/app/jobs/actions";

// This handles the OPTIONS 404 error
export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      "Access-Control-Allow-Origin": "*", // Or your specific website URL
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Log the data so you can see it in the terminal
    console.log("Incoming Web Lead:", body);

    const formData = new FormData();
    
    // Mapping the React 'name' to 'clientName'
    formData.append("clientName", body.name || "Web Prospect");
    
    // Using the phone from the website, or a fallback
    formData.append("clientPhone", body.phone || "0000000000");
    
    // Mapping the React 'service' to 'serviceType'
    formData.append("serviceType", body.service || "General Inquiry");
    
    // Mapping the React 'location' to 'address'
    formData.append("address", body.location || "Website Lead");
    
    // Set status based on urgency or default to pending
    const status = body.urgency === "High" ? "urgent" : "pending";
    formData.append("status", status);

    await createJob(formData);

    return NextResponse.json({ success: true }, {
      status: 201,
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to process lead" }, { status: 500 });
  }
}