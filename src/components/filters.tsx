"use client";
import { useState } from "react";

type Props = { onFilter: (filters: any) => void };

export default function Filters({ onFilter }: Props) {
  const [platform, setPlatform] = useState("");
  const [minFollowers, setMinFollowers] = useState(0);

  const apply = () => onFilter({ platform, minFollowers });

  return (
    <div className="flex gap-2 mb-4">
      <select value={platform} onChange={e => setPlatform(e.target.value)} className="border p-2 rounded">
        <option value="">All Platforms</option>
        <option value="instagram">Instagram</option>
        <option value="tiktok">TikTok</option>
        <option value="youtube">YouTube</option>
        <option value="x">X</option>
      </select>
      <input type="number" value={minFollowers} onChange={e => setMinFollowers(Number(e.target.value))} placeholder="Min Followers" className="border p-2 rounded" />
      <button onClick={apply} className="bg-blue-500 text-white px-4 py-2 rounded">Apply</button>
    </div>
  );
}
