"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between">
      <Link href="/">Home</Link>
      <Link href="/influencers">Influencers</Link>
    </nav>
  );
}
