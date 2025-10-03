import { User, UserCreateRequest, UserUpdateRequest } from "@/types/user";

const API_BASE_URL = "http://localhost:8080/api/users";

export async function getAllUsers(): Promise<User[]> {
	const response = await fetch(API_BASE_URL);
	if (!response.ok) {
		throw new Error("Failed to fetch users");
	}
	return response.json();
}

export async function getUser(id: number): Promise<User> {
	const response = await fetch(`${API_BASE_URL}/${id}`);
	if (!response.ok) {
		throw new Error("Failed to fetch user");
	}
	return response.json();
}

export async function createUser({ user, photo, documents }: UserCreateRequest): Promise<User> {
	const formData = new FormData();
	formData.append("user", new Blob([JSON.stringify(user)], { type: "application/json" }));

	if (photo) {
		formData.append("photo", photo);
	}

	if (documents) {
		documents.forEach((doc) => {
			formData.append("documents", doc);
		});
	}

	const response = await fetch(API_BASE_URL, {
		method: "POST",
		body: formData
	});

	if (!response.ok) {
		throw new Error("Failed to create user");
	}

	return response.json();
}

export async function updateUser(id: number, { user, photo, documents }: UserUpdateRequest): Promise<User> {
	const formData = new FormData();
	formData.append("user", new Blob([JSON.stringify(user)], { type: "application/json" }));

	if (photo) {
		formData.append("photo", photo);
	}

	if (documents) {
		documents.forEach((doc) => {
			formData.append("documents", doc);
		});
	}

	const response = await fetch(`${API_BASE_URL}/${id}`, {
		method: "PUT",
		body: formData
	});

	if (!response.ok) {
		throw new Error("Failed to update user");
	}

	return response.json();
}

export async function deleteUser(id: number): Promise<void> {
	const response = await fetch(`${API_BASE_URL}/${id}`, {
		method: "DELETE"
	});

	if (!response.ok) {
		throw new Error("Failed to delete user");
	}
}
