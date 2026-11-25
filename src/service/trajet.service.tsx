export async function updateTrajetStatus(
    trajetId: string,
    statut: "a_faire" | "en_cours" | "termine"
) {
    const token = localStorage.getItem("token");

    const response = await fetch(
        `http://localhost:3000/api/v1/trajets/${trajetId}/status`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ statut }),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update trajet status");
    }

    return result;
}