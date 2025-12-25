import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">User CRUD ASSIGNMENT</h1>
        <Link
          href="/users"
          className="bg-white text-black px-8 py-3 rounded-lg text-lg"
        >
          View All Users
        </Link>
      </div>
    </div>
  );
}
