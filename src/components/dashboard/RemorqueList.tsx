
import { useEffect, useState } from "react";
import { getAllRemorques } from "../../service/remorque.service";
import type { Remorque } from "../../types/Remorque";
import "../../style/RemorqueList.css"
import { useNavigate } from "react-router-dom";
export default function RemorqueList() {
    const [remorques, setRemorques] = useState<Remorque[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
const navigate  = useNavigate()
    async function getAllRemorque() {
        try {
            setLoading(true);
            setError("");

            const result = await getAllRemorques();

            setRemorques(result.data ?? result);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to fetch remorques"
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getAllRemorque();
    }, []);

    if (loading) return <p>Loading remorques...</p>;

    if (error) return <p>{error}</p>;

    return (<div className="remorques-page">
        <div className="remorques-header">
            <div>
                <h1>Remorques</h1>
                <p>Manage your trailers fleet.</p>
            </div>
            <button
                onClick={() => navigate("/dashboard/remorques/create")}
            >
                + Add Remorque
            </button>
        </div>

        <div className="remorques-table-container">
            <table className="remorques-table">
                <thead>
                    <tr>
                        <th>Matricule</th>
                        <th>Type</th>
                        <th>Charge maximale</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {remorques.length > 0 ? (
                        remorques.map((remorque) => (
                            <tr key={remorque._id}>
                                <td>{remorque.matricule}</td>
                                <td>{remorque.type}</td>
                                <td>{remorque.chargeMax} kg</td>
                                <td>{remorque.status}</td>
                                <td><button
                                    onClick={() =>
                                        navigate(`/dashboard/remorques/edit/${remorque._id}`)
                                    }
                                >
                                    Edit
                                </button></td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4}>No remorques found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>

    );
}
