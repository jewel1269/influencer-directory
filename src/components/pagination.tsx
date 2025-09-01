"use client";

type Props = {
  page: number;
  total: number;
  perPage: number;
  onPageChange: (p: number) => void;
};

export default function Pagination({ page, total, perPage, onPageChange }: Props) {
  const totalPages = Math.ceil(total / perPage);
  return (
    <div className="flex gap-2 mt-4">
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="px-2 py-1 bg-gray-300 rounded">Prev</button>
      <span>{page} / {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="px-2 py-1 bg-gray-300 rounded">Next</button>
    </div>
  );
}
