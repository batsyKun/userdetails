"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UserForm from "@/components/users/UserForm";
import { createUser } from "@/app/api/users";

interface Address {
	line1: string;
	city: string;
	state: string;
	pincode: string;
}

export default function CreateUserPage() {
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);

	const handleSubmit = async (data: {
		user: {
			username: string;
			dob: string;
			gender: "Male" | "Female" | "Other";
			communicationLanguages: string[];
			addresses: Address[];
		};
		photo: File | null;
		documents: File[];
	}) => {
		try {
			await createUser({ user: data.user, photo: data.photo, documents: data.documents });
			router.push("/");
			setError(null);
		} catch (err) {
			setError("Failed to create user");
		}
	};

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-2xl font-semibold text-gray-900 mb-6">Create New User</h1>
				<UserForm onSubmit={handleSubmit} />
			</div>
		</div>
	);
}
