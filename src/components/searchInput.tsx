"use client";
import { useState, useEffect } from "react";

type Props = { onSearch: (value: string) => void };

export default function SearchInput({ onSearch }: Props) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => onSearch(value), 300);
    return () => clearTimeout(handler);
  }, [value]);

  return <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Search..." className="border p-2 rounded w-full" />;
}
