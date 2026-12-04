
import type { Remorque } from "../types/Remorque";

const API_URL = "http://localhost:3000/api/v1/remorques";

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

export async function getAllRemorques() {
    const response = await fetch(API_URL, {
        headers: getHeaders(),
    });

    return handleResponse(response);
}

export async function createRemorque(remorque: Omit<Remorque, "_id">) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(remorque),
    });

    return handleResponse(response);
}

export async function findRemorqueById(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ id }),
    });

    return handleResponse(response);
}

export async function updateRemorque(
    id: string,
    remorque: Omit<Remorque, "_id">
) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(remorque),
    });

    return handleResponse(response);
}
