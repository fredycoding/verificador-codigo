import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const code = body.code;

  // Leemos el código desde .env.local
  const secret = process.env.SECRET_CODE;

  if (code === secret) {
    return NextResponse.json({ ok: true });
  } else {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
}
