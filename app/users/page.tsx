"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../../lib/axios";
import { User } from "../../Model/user";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/users`).then((res) => {
      setUsers(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-white">All Users</h1>

        <div className="grid gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-black text-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <p className="mt-1">{user.email}</p>
                </div>
                <Link
                  href={`/users/${user.id}`}
                  className="bg-white text-black px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
