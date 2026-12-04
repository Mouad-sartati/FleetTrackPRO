
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    findRemorqueById,
    updateRemorque
} from "../../service/remorque.service";
import type { Remorque } from "../../types/Remorque";
import RemorqueForm from "./RemorqueForm";
import "../../style/RemorqueForm.css";

export default function EditRemorque() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [remorque, setRemorque] = useState<Remorque | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchRemorque() {
            try {
                if (!id) {
                    throw new Error("Remorque ID is missing");
                }

                const result = await findRemorqueById(id);
                setRemorque(result.data ?? result);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to fetch remorque"
                );
            } finally {
                setLoading(false);
            }
        }

        fetchRemorque();
    }, [id]);

    async function handleUpdate(data: Omit<Remorque, "_id">) {
        if (!id) throw new Error("Remorque ID is missing");

        await updateRemorque(id, data);
        navigate("/dashboard/remorques");
    }

    if (loading) return <p>Loading remorque...</p>;
    if (error) return <p>{error}</p>;
    if (!remorque) return <p>Remorque not found.</p>;

    return (
        <div className="remorque-form-page">
            <h1>Edit Remorque</h1>
            <p>Update trailer information.</p>

            <RemorqueForm
                initialData={remorque}
                onSubmit={handleUpdate}
                buttonText="Update Remorque"
            />
        </div>
    );
}
