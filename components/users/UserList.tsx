"use client";

import { User } from "@/types/user";
import Link from "next/link";

interface UserListProps {
	users: User[];
	onDelete: (id: number) => void;
}

export default function UserList({ users, onDelete }: UserListProps) {
	return (
		<div className="overflow-x-auto">
			<table className="min-w-full divide-y divide-gray-200">
				<thead className="bg-gray-50">
					<tr>
						<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
						<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date of Birth</th>
						<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
						<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Languages</th>
						<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
					</tr>
				</thead>
				<tbody className="bg-white divide-y divide-gray-200">
					{users.map((user) => (
						<tr key={user.userId}>
							<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.username}</td>
							<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(user.dob).toLocaleDateString()}</td>
							<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.gender}</td>
							<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.communicationLanguages.join(", ")}</td>
							<td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
								<Link href={`/users/${user.userId}`} className="text-indigo-600 hover:text-indigo-900">
									View
								</Link>
								<Link href={`/users/${user.userId}/edit`} className="text-yellow-600 hover:text-yellow-900">
									Edit
								</Link>
								<button onClick={() => user.userId && onDelete(user.userId)} className="text-red-600 hover:text-red-900">
									Delete
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
