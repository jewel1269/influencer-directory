import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const influencer = await prisma.influencer.findUnique({ where: { id: Number(params.id) } });
  return NextResponse.json(influencer);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const user = requireAuth(req, ["admin"]);
  const body = await req.json();
  const influencer = await prisma.influencer.update({ where: { id: Number(params.id) }, data: body });
  return NextResponse.json(influencer);
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const user = requireAuth(req, ["admin"]);
  await prisma.influencer.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
