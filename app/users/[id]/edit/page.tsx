"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { User, UserFormData } from "@/types/user";
import { getUser, updateUser } from "@/app/api/users";
import UserForm from "@/components/users/UserForm";

export default function EditUserPage() {
	const router = useRouter();
	const params = useParams();
	const userId = parseInt(params.id as string, 10);
	const [user, setUser] = useState<User | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchUser = async () => {
			try {
				const data = await getUser(userId);
				setUser(data);
				setError(null);
			} catch (err) {
				setError("Failed to load user");
			}
		};

		fetchUser();
	}, [userId]);

	const handleSubmit = async (data: UserFormData) => {
		try {
			await updateUser(userId, { user: data.user, photo: data.photo, documents: data.documents });
			router.push(`/users/${userId}`);
			setError(null);
		} catch (err) {
			setError("Failed to update user");
		}
	};

	if (!user) {
		return <div>Loading...</div>;
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit User</h1>
				{error && <div className="text-red-600 mb-4">{error}</div>}
				<UserForm initialData={user} onSubmit={handleSubmit} />
			</div>
		</div>
	);
}
