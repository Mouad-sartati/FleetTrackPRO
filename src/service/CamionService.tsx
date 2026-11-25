const API_URL = "http://localhost:3000/api/v1/comion"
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
export async function getAllCamions() {
    const response = await fetch(API_URL,{
        headers:getHeaders(),
    });

    return handleResponse(response)
}

export async function createcamion(camion: Omit<Camion, "_id">) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(camion),
    });

   return handleResponse(response)
}

export async function findComionById(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
        method:"POST",
        headers: getHeaders(),
        body: JSON.stringify({id:id}),

    });

    return handleResponse(response);
}
export async function updateCamion(
    id: string,
    camion: Omit<Camion, "_id">
) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(camion),
    });

    return handleResponse(response);
}