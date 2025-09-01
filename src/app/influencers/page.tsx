"use client";
import Filters from "@/components/filters";
import Pagination from "@/components/pagination";
import SearchInput from "@/components/searchInput";
import Table from "@/components/table";
import { useState, useEffect } from "react";


export default function InfluencersPage() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");

  const perPage = 20;

  useEffect(() => {
    async function fetchData() {
      const params = new URLSearchParams({ page: page.toString(), perPage: perPage.toString(), ...filters, search });
      const res = await fetch(`/api/influencers?${params}`);
      const json = await res.json();
      setData(json.data);
      setTotal(json.total);
    }
    fetchData();
  }, [page, filters, search]);

  

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Influencers</h1>
      <Filters onFilter={setFilters} />
      <SearchInput onSearch={setSearch} />
      <Table columns={["ID", "Name", "Platform", "Username", "Followers", "EngagementRate", "Country"]} data={data} />
      <Pagination page={page} total={total} perPage={perPage} onPageChange={setPage} />
    </div>
  );
}
