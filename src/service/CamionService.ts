export async function getAllCamions() {
    const response = await fetch("http://localhost:3000/api/comion");

    if (!response.ok) {
        throw new Error("Failed to fetch camions");
    }

    return response.json();
}