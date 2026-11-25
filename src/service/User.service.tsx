
import type { User, UserFormData } from "../types/user";

const API_URL = "http://localhost:3000/api/v1/users";

function getHeaders() {
    const token = localStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
    };
}

async function handleResponse(response: Response) {
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Request failed");
    }

    return result;
}

export async function getAllUsers(): Promise<User[]> {
    const response = await fetch(API_URL, {
        headers: getHeaders()
    });

    const result = await handleResponse(response);

    return Array.isArray(result)
        ? result
        : result.users ?? result.data?.users ?? result.data ?? [];
}
export async function findUsebyID(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "GET",
        headers: getHeaders(),
    });

    return handleResponse(response)


}
export async function createUser(data: UserFormData) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(data)
    });

    return handleResponse(response);
}

export async function updateUser(id: string, data: Partial<UserFormData>) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(data)
    });

    return handleResponse(response);
}
