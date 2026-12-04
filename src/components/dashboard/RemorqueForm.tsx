
import { useState } from "react";
import type { Remorque, VehicleStatus } from "../../types/Remorque";

interface Props {
    initialData?: Remorque;
    onSubmit: (data: Omit<Remorque, "_id">) => Promise<void>;
    buttonText: string;
}

export default function RemorqueForm({
    initialData,
    onSubmit,
    buttonText
}: Props) {
    const [type, setType] = useState(initialData?.type ?? "");
    const [matricule, setMatricule] = useState(
        initialData?.matricule?.toString() ?? ""
    );
    const [chargeMax, setChargeMax] = useState(
        initialData?.chargeMax?.toString() ?? ""
    );
    const [status, setStatus] = useState<VehicleStatus>(
        initialData?.status ?? "available"
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await onSubmit({
                type,
                matricule: Number(matricule),
                chargeMax: Number(chargeMax),
                status
            });
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="remorque-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="type">Type</label>
                <input
                    id="type"
                    type="text"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    placeholder="Enter trailer type"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="matricule">Matricule</label>
                <input
                    id="matricule"
                    type="number"
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value)}
                    placeholder="Enter matricule"
                    required
                    min="1"
                />
            </div>

            <div className="form-group">
                <label htmlFor="chargeMax">Charge maximale (kg)</label>
                <input
                    id="chargeMax"
                    type="number"
                    value={chargeMax}
                    onChange={(e) => setChargeMax(e.target.value)}
                    placeholder="Enter maximum load"
                    required
                    min="1"
                />
            </div>

            <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                    id="status"
                    value={status}
                    onChange={(e) =>
                        setStatus(e.target.value as VehicleStatus)
                    }
                    required
                >
                    <option value="available">Available</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="on_tragect">On Traject</option>
                </select>
            </div>

            {error && <p className="remorque-form-error">{error}</p>}

            <button type="submit" disabled={loading}>
                {loading ? "Saving..." : buttonText}
            </button>
        </form>
    );
}
