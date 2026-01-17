"use client";

import { useEffect, useState } from "react";

export default function ApplicationsPage() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/applications/list", { cache: "no-store" });
        const data = await res.json();
        setList(data);
      } catch (err) {
        console.error("Error loading applications:", err);
      }
      setLoading(false);
    }
    load();
  }, []); // IMPORTANT: EMPTY DEPENDENCY ARRAY → NO LOOP

  if (loading)
    return (
      <div className="p-10 text-white">Loading applications...</div>
    );

  return (
    <main className="p-10 text-white">
      <h1 className="text-3xl font-bold mb-6">Applications</h1>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-2">Job</th>
            <th className="p-2">Platform</th>
            <th className="p-2">Status</th>
            <th className="p-2">Updated</th>
          </tr>
        </thead>

        <tbody>
          {list.map((a) => (
            <tr key={a.jobId} className="border-b border-gray-800">
              <td className="p-2">{a.title ?? a.jobId}</td>
              <td className="p-2">{a.platform ?? "-"}</td>
              <td className="p-2">{a.status}</td>
              <td className="p-2">
                {a.updatedAt ? new Date(a.updatedAt).toLocaleString() : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
