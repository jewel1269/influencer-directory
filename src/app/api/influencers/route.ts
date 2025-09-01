import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const page = Number(url.searchParams.get("page") || 1);
  const perPage = Number(url.searchParams.get("perPage") || 20);
  const platform = url.searchParams.get("platform");
  const minFollowers = Number(url.searchParams.get("minFollowers") || 0);
  const search = url.searchParams.get("search");

  const where: any = { followers: { gte: minFollowers } };
  if (platform) where.platform = platform;
  if (search) where.OR = [{ name: { contains: search } }, { username: { contains: search } }];

  const [data, total] = await Promise.all([
    prisma.influencer.findMany({
      where,
      skip: (page - 1) * perPage,
      take: perPage,
      orderBy: { followers: "desc" },
    }),
    prisma.influencer.count({ where }),
  ]);

  return NextResponse.json({ data, total, page, perPage });
}

export async function POST(req: NextRequest) {
  const user = requireAuth(req, ["admin"]);
  const body = await req.json();

  const influencer = await prisma.influencer.create({ data: body });
  return NextResponse.json(influencer);
}
