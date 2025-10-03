"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";

interface Address {
	line1: string;
	city: string;
	state: string;
	pincode: string;
	addressId?: number;
	line2?: string;
}

const initialAddress: Address = {
	addressId: 0,
	line1: "",
	city: "",
	state: "",
	pincode: ""
};

const languageOptions = ["English", "Hindi", "Malayalam", "French"];
const genderOptions = [
	{ label: "Male", value: "Male" },
	{ label: "Female", value: "Female" },
	{ label: "Other", value: "Other" }
];

interface UserFormProps {
	initialData?: {
		username: string;
		dob: string;
		gender: string;
		communicationLanguages: string[];
		addresses: Address[];
	};
	onSubmit: (data: {
		user: {
			username: string;
			dob: string;
			gender: string;
			communicationLanguages: string[];
			addresses: Address[];
		};
		photo: File | null;
		documents: File[];
	}) => Promise<void>;
}

export default function UserForm({ initialData, onSubmit }: UserFormProps) {
	const [username, setUsername] = useState<string>(initialData?.username || "");
	const [dob, setDob] = useState<string>(initialData?.dob || "");
	const [gender, setGender] = useState<string>(initialData?.gender || "");
	const [communicationLanguage, setCommunicationLanguage] = useState<string>(initialData?.communicationLanguages?.[0] || "");
	const [addresses, setAddresses] = useState<Address[]>(initialData?.addresses ? initialData.addresses.map(({ addressId, line2, ...rest }) => rest) : [{ ...initialAddress }]);
	const [photo, setPhoto] = useState<File | null>(null);
	const [documents, setDocuments] = useState<File[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const [errors, setErrors] = useState<{
		username?: string;
		dob?: string;
		gender?: string;
		communicationLanguage?: string;
		addresses?: string;
		submit?: string;
	}>({});

	const handleAddAddress = () => setAddresses([...addresses, { ...initialAddress }]);
	const handleAddressChange = (index: number, field: keyof Address, value: string) => {
		const newAddresses = [...addresses];
		newAddresses[index] = { ...newAddresses[index], [field]: value };
		setAddresses(newAddresses);
	};
	const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (files && files.length > 0) setPhoto(files[0]);
	};
	const handleDocumentsChange = (e: ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (files) setDocuments(Array.from(files));
	};

	const validateFields = () => {
		const newErrors: typeof errors = {};
		if (!username.trim()) newErrors.username = "Username is required.";
		if (!dob) newErrors.dob = "Date of Birth is required.";
		if (!gender) newErrors.gender = "Gender is required.";
		if (!communicationLanguage) newErrors.communicationLanguage = "Communication language is required.";
		if (addresses.length === 0 || addresses.some((addr) => !addr.line1.trim() || !addr.pincode.trim())) newErrors.addresses = "All addresses must have street and postal code filled.";
		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		if (!validateFields()) return;

		try {
			setIsSubmitting(true);
			setErrors({});

			const userData = {
				username,
				dob,
				gender,
				communicationLanguages: communicationLanguage ? [communicationLanguage] : [],
				addresses
			};
			await onSubmit({
				user: userData,
				photo,
				documents
			});

			// Clear form after successful submission if not in edit mode
			if (!initialData) {
				setUsername("");
				setDob("");
				setGender("");
				setCommunicationLanguage("");
				setAddresses([{ ...initialAddress }]);
				setPhoto(null);
				setDocuments([]);
				setErrors({});
			}
		} catch {
			setErrors((prev) => ({
				...prev,
				submit: "Failed to submit form. Please try again."
			}));
		} finally {
			setIsSubmitting(false);
		}
	};

	const inputClass = "w-full border border-gray-700 bg-gray-800 rounded-md px-4 py-3 text-gray-100 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-3 focus:ring-blue-500 transition";

	return (
		<form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-8 bg-gray-900 rounded-lg shadow-xl space-y-8" encType="multipart/form-data">
			<h2 className="text-3xl font-bold text-gray-100 mb-6 text-center">User Details Form</h2>

			{/* Username */}
			<div>
				<label htmlFor="username" className="block mb-2 text-sm font-semibold text-gray-200">
					Username <span className="text-red-600">*</span>
				</label>
				<input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" className={inputClass} />
				{errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
			</div>

			{/* DOB */}
			<div>
				<label htmlFor="dob" className="block mb-2 text-sm font-semibold text-gray-200">
					Date of Birth <span className="text-red-600">*</span>
				</label>
				<input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={inputClass} />
				{errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob}</p>}
			</div>

			{/* Gender */}
			<div>
				<label htmlFor="gender" className="block mb-2 text-sm font-semibold text-gray-200">
					Gender <span className="text-red-600">*</span>
				</label>
				<select id="gender" value={gender} onChange={(e) => setGender(e.target.value)} className={inputClass}>
					<option value="" disabled>
						Select Gender
					</option>
					{genderOptions.map((g) => (
						<option key={g.value} value={g.value}>
							{g.label}
						</option>
					))}
				</select>
				{errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
			</div>

			{/* Communication Language Dropdown */}
			<div>
				<label htmlFor="communicationLanguage" className="block mb-2 text-sm font-semibold text-gray-200">
					Communication Language <span className="text-red-600">*</span>
				</label>
				<select id="communicationLanguage" value={communicationLanguage} onChange={(e) => setCommunicationLanguage(e.target.value)} className={inputClass}>
					<option value="" disabled>
						Select Language
					</option>
					{languageOptions.map((lang) => (
						<option key={lang} value={lang}>
							{lang}
						</option>
					))}
				</select>
				{errors.communicationLanguage && <p className="text-red-500 text-sm mt-1">{errors.communicationLanguage}</p>}
			</div>

			{/* Addresses */}
			<div>
				<label className="block mb-2 text-sm font-semibold text-gray-200">Addresses</label>
				{errors.addresses && <p className="text-red-500 text-sm mb-2">{errors.addresses}</p>}
				<div className="space-y-6">
					{addresses.map((address, idx) => (
						<div key={idx} className="border rounded-lg border-gray-700 p-6 bg-gray-800 shadow-sm text-gray-100">
							<h3 className="text-lg font-semibold mb-4">Address {idx + 1}</h3>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="md:col-span-2">
									<input type="text" placeholder="Street Address" value={address.line1} onChange={(e) => handleAddressChange(idx, "line1", e.target.value)} className={inputClass} required />
								</div>
								<input type="text" placeholder="City" value={address.city} onChange={(e) => handleAddressChange(idx, "city", e.target.value)} className={inputClass} />
								<input type="text" placeholder="State" value={address.state} onChange={(e) => handleAddressChange(idx, "state", e.target.value)} className={inputClass} />

								<input type="text" placeholder="Postal Code" value={address.pincode} onChange={(e) => handleAddressChange(idx, "pincode", e.target.value)} className={inputClass} required />
							</div>
						</div>
					))}
				</div>
				<button
					type="button"
					onClick={handleAddAddress}
					className="mt-4 inline-flex items-center px-6 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
				>
					+ Add Address
				</button>
			</div>

			{/* Uploads */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				{/* Photo */}
				<div>
					<label className="block mb-2 text-sm font-semibold text-gray-200">Photo Upload</label>
					<input
						type="file"
						accept="image/*"
						onChange={handlePhotoChange}
						className="block w-full text-sm text-gray-400 cursor-pointer rounded border border-gray-700 p-2 bg-gray-800 hover:bg-gray-700 transition"
					/>
				</div>

				{/* Documents */}
				<div>
					<label className="block mb-2 text-sm font-semibold text-gray-200">Documents Upload</label>
					<input
						type="file"
						multiple
						onChange={handleDocumentsChange}
						className="block w-full text-sm text-gray-400 cursor-pointer rounded border border-gray-700 p-2 bg-gray-800 hover:bg-gray-700 transition"
					/>
				</div>
			</div>

			{/* Error Message */}
			{errors.submit && (
				<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
					<span className="block sm:inline">{errors.submit}</span>
				</div>
			)}

			{/* Buttons */}
			<div className="flex flex-col md:flex-row justify-between gap-4 mt-8">
				<button
					type="submit"
					className="w-full md:w-auto px-10 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={isSubmitting}
				>
					{isSubmitting ? "Saving..." : "Save"}
				</button>
				<button
					type="button"
					onClick={() => {
						setUsername("");
						setDob("");
						setGender("");
						setCommunicationLanguage("");
						setAddresses([{ ...initialAddress }]);
						setPhoto(null);
						setDocuments([]);
						setErrors({});
					}}
					className="w-full md:w-auto px-10 py-3 border border-gray-600 rounded-lg text-gray-300 font-semibold hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={isSubmitting}
				>
					Cancel
				</button>
			</div>
		</form>
	);
}
