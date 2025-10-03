export interface Address {
	line1: string;
	city: string;
	state: string;
	pincode: string;
}

export interface User {
	userId?: number;
	username: string;
	dob: string;
	gender: "Male" | "Female" | "Other";
	communicationLanguages: string[];
	addresses: Address[];
	photoPath?: string;
	documentPaths?: string[];
}

export type UserFormData = Omit<User, "id">;

export interface UserCreateRequest {
	user: User;
	photo?: File;
	documents?: File[];
}

export interface UserUpdateRequest {
	user: User;
	photo?: File;
	documents?: File[];
}
