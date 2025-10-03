"use client";

import { User } from "@/types/user";
import Link from "next/link";
import Image from "next/image";

interface UserDetailsProps {
	user: User;
}

export default function UserDetails({ user }: UserDetailsProps) {
	return (
		<div className="bg-white shadow overflow-hidden sm:rounded-lg">
			<div className="px-4 py-5 sm:px-6 flex items-center">
				<div className="flex-shrink-0 mr-4">
					{user.photoPath ? (
						<Image
							src={`http://localhost:8080/${user.photoPath.replace(/\\/g, "/")}`}
							alt={`${user.username}'s profile`}
							width={96}
							height={96}
							className="rounded-full object-cover border-2 border-gray-200"
						/>
					) : (
						<div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center">
							<span className="text-gray-500 text-2xl">{user.username.charAt(0).toUpperCase()}</span>
						</div>
					)}
				</div>
				<h3 className="text-lg leading-6 font-medium text-gray-900">User Information</h3>
			</div>
			<div className="border-t border-gray-200">
				<dl>
					<div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
						<dt className="text-sm font-medium text-gray-500">Username</dt>
						<dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.username}</dd>
					</div>
					<div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
						<dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
						<dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{new Date(user.dob).toLocaleDateString()}</dd>
					</div>
					<div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
						<dt className="text-sm font-medium text-gray-500">Gender</dt>
						<dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.gender}</dd>
					</div>
					<div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
						<dt className="text-sm font-medium text-gray-500">Communication Languages</dt>
						<dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.communicationLanguages.join(", ")}</dd>
					</div>
					<div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
						<dt className="text-sm font-medium text-gray-500">Addresses</dt>
						<dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
							<ul className="border border-gray-200 rounded-md divide-y divide-gray-200">
								{user.addresses.map((address, index) => (
									<li key={index} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
										<div className="w-0 flex-1">
											<p>{address.line1}</p>
											<p>{`${address.city}, ${address.state} ${address.pincode}`}</p>
										</div>
									</li>
								))}
							</ul>
						</dd>
					</div>
				</dl>
			</div>
			<div className="px-4 py-3 bg-gray-50 text-right sm:px-6 space-x-2">
				<Link
					href={`/users/${user.userId}/edit`}
					className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
				>
					Edit
				</Link>
				<Link
					href="/users"
					className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
				>
					Back to List
				</Link>
			</div>
		</div>
	);
}
