"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { User } from "@/types/user";
import UserList from "@/components/users/UserList";
import { getAllUsers, deleteUser } from "@/app/api/users";

export default function UsersPage() {
	const [users, setUsers] = useState<User[]>([]);
	const [error, setError] = useState<string | null>(null);

	const fetchUsers = async () => {
		try {
			const data = await getAllUsers();
			setUsers(data);
			setError(null);
		} catch (err) {
			setError("Failed to load users");
		}
	};

	useEffect(() => {
		fetchUsers();
	}, []);

	const handleDelete = async (id: number) => {
		if (confirm("Are you sure you want to delete this user?")) {
			try {
				await deleteUser(id);
				setUsers(users.filter((user) => user.userId !== id));
				setError(null);
			} catch (err) {
				setError("Failed to delete user");
			}
		}
	};

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-2xl font-semibold text-gray-900">Users</h1>
				<Link
					href="/users/create"
					className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
				>
					Add New User
				</Link>
			</div>
			<UserList users={users} onDelete={handleDelete} />
		</div>
	);
}
