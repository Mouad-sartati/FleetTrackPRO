import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { findComionById, updateCamion } from "../../service/CamionService";
import "../../style/CreateUser.css";

interface CamionFormData {
    modele: string;
    matricule: string;
    kilometrage: string;
    status: string;
}

export default function EditCamion() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState<CamionFormData>({
        modele: "",
        matricule: "",
        kilometrage: "",
        status: "Disponible",
    });

    useEffect(() => {
        async function fetchCamion() {
            if (!id) return;

            const result = await findComionById(id);
        console.log(result);

            const camion = result.data;
console.log(result)
            setFormData({
                modele: camion.modele,
                matricule: String(camion.matricule),
                kilometrage: String(camion.kilometrage),
                status: camion.status,
            });
        }

        fetchCamion();
    }, [id]);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!id) return;

        const updatedCamion = {
            modele: formData.modele,
            matricule: Number(formData.matricule),
            kilometrage: Number(formData.kilometrage),
            status: formData.status,
        };

        const result = await updateCamion(id, updatedCamion);

        console.log(result);

        navigate("/dashboard/admin");
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md space-y-4 rounded-xl border p-6"
        >
            <h2 className="text-xl font-bold">Modifier un camion</h2>

            <div>
                <label htmlFor="modele" className="mb-1 block">
                    Modèle
                </label>
                <input
                    id="modele"
                    type="text"
                    name="modele"
                    value={formData.modele}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border p-2"
                />
            </div>

            <div>
                <label htmlFor="matricule" className="mb-1 block">
                    Matricule
                </label>
                <input
                    id="matricule"
                    type="number"
                    name="matricule"
                    value={formData.matricule}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border p-2"
                />
            </div>

            <div>
                <label htmlFor="kilometrage" className="mb-1 block">
                    Kilométrage
                </label>
                <input
                    id="kilometrage"
                    type="number"
                    name="kilometrage"
                    min="0"
                    value={formData.kilometrage}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border p-2"
                />
            </div>

            <div>
                <label htmlFor="status" className="mb-1 block">
                    Statut
                </label>
                <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border p-2"
                >
                    <option value="available">available</option>
                    <option value="on_tragect">En mission</option>
                    <option value="maintenance">En maintenance</option>
                </select>
            </div>

            <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Modifier le camion
            </button>

            <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="w-full rounded-md border px-4 py-2"
            >
                Annuler
            </button>
        </form>
    );
}