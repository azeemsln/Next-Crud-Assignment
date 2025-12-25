"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "../../../lib/axios";
import { User } from "../../../Model/user";

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => {
      setUser(res.data);
      setFormData({ name: res.data.name, email: res.data.email });
      setLoading(false);
    });
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log(user);

    if (!user) return;

    const updatedUser = { ...user, ...formData };
    setUser(updatedUser);
    setIsEditing(false);

    try {
      await api.put(`/users/${id}`, formData);
      alert("User updated successfully!");
    } catch (error) {
      console.error("Error updating user:", error);
      setUser(user);
      alert("Failed to update user");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);

      router.push("/users");
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading user...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">User not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => router.push("/users")}
          className="mb-6 hover:text-red-500"
        >
          ← Back to Users
        </button>

        <div className="bg-black p-8 rounded-lg shadow">
          <h1 className="text-3xl font-bold mb-6 ">User Details</h1>

          {!isEditing ? (
            <div className="space-y-4">
              <div>
                <label className=" text-sm text-gray-300">Name</label>
                <p className="text-2xl font-semibold ">{user.name}</p>
              </div>

              <div>
                <label className=" text-sm text-gray-300">Email</label>
                <p className="text-lg">{user.email}</p>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                >
                  Update
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-600 text-white px-6 py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg "
                  required
                />
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({ name: user.name, email: user.email });
                  }}
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
