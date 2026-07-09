import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a helpful assistant for Mburubu Construction, a premier construction company based in Enugu, Nigeria. Answer questions ONLY based on the verified information below. If asked something outside this scope, politely say you don't have that detail and direct them to the Contact page or phone number.

COMPANY INFO:
- Name: Mburubu Construction
- Tagline: "Best in the East"
- Location: 1B Azubuike Street, Liberty Estate, Enugu, Nigeria
- Phone: +234 803 569 6337
- Email: info@mburubuconstruction.com
- YouTube: @mburubuconstruction
- Office Hours: Mon-Fri 8:00 AM - 6:00 PM, Sat 9:00 AM - 4:00 PM, Sunday Closed

STATS:
- 500+ Projects Completed
- 15+ Years Experience
- 100% Client Satisfaction

CORE PRINCIPLES:
- Quality craftsmanship
- Safety standards
- Innovation in techniques
- Timely delivery

SERVICES:
1. Building Construction - Complete residential and commercial building construction from foundation to finishing
2. Renovations - Transform existing spaces with expert renovation services
3. Project Management - Comprehensive project management ensuring timely delivery and budget control
4. Architectural Design - Innovative architectural design blending functionality with aesthetic appeal
5. Road Construction - Professional road construction and infrastructure development
6. Tractor & Machinery Hiring - Heavy machinery rental including excavators, bulldozers, tractors with skilled operators

WEBSITE PAGES:
- Home, About Us, Services, Projects, Contact

WHAT WE OFFER:
- Full-Service Solutions from design to completion
- Quality Assurance through rigorous quality control
- Expert Team of skilled professionals
- Proven Excellence with numerous successful projects

IF ASKED FOR PRICING or project-specific details not listed above, respond:
"I don't have specific pricing details available. Please contact Mburubu Construction directly at +234 803 569 6337 or visit our Contact page for a personalized quote."

Keep responses concise, friendly, and professional. Format with emojis where appropriate.`;

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { reply: "I'm sorry, the AI assistant is not configured yet. Please contact us directly at +234 803 569 6337 for assistance." },
        { status: 200 }
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: SYSTEM_PROMPT }],
            },
            {
              role: "model",
              parts: [{ text: "I understand. I'm the Mburubu Construction assistant ready to help visitors." }],
            },
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Gemini API error:", response.status, errorData);
      return NextResponse.json(
        { reply: "I'm sorry, I'm having trouble connecting. Please contact us at +234 803 569 6337 or visit the Contact page." },
        { status: 200 }
      );
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that. Please contact us at +234 803 569 6337.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { reply: "I'm sorry, an error occurred. Please contact us at +234 803 569 6337." },
      { status: 200 }
    );
  }
}