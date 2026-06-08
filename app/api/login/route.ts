import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { password } = await request.json();

  console.log("Received password:", password);
  console.log("Expected password:", process.env.ACCESS_PASSWORD);
  console.log("Match:", password === process.env.ACCESS_PASSWORD);

  if (password === process.env.ACCESS_PASSWORD) {
    const response = NextResponse.json({ success: true });
    response.cookies.set("her_auth", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
    return response;
  }

  return NextResponse.json({ success: false }, { status: 401 });
}
