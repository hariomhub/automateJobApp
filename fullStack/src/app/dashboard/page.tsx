import Link from "next/link";

export default async function Dashboard() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/dashboard/stats`,
    { cache: "no-store" }
  );

  const stats = await res.json();

  return (
    <main className="p-10 text-white">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Stats Overview */}
      <div className="space-y-3 mb-10 bg-gray-900 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-semibold mb-2">Overall Stats</h2>

        <div>Jobs Matched: {stats.totalMatched}</div>
        <div>Jobs Applied: {stats.totalApplied}</div>
        <div>Failed: {stats.totalFailed}</div>
        <div>Needs Attention: {stats.totalIncomplete}</div>
      </div>

      {/* Applications Details Card */}
      <Link href="/applications">
        <div className="cursor-pointer bg-blue-600 hover:bg-blue-700 transition p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">Application Details</h2>
          <p className="text-sm text-gray-100">Click to view all your job applications</p>
        </div>
      </Link>
    </main>
  );
}
