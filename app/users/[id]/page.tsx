"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import UserDetails from "@/components/users/UserDetails";
import { User } from "@/types/user";
import { getUser } from "@/app/api/users";

export default function UserDetailsPage() {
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

	if (error) {
		return <div className="text-red-600">{error}</div>;
	}

	if (!user) {
		return <div>Loading...</div>;
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<UserDetails user={user} />
		</div>
	);
}
