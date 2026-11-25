import { useState } from "react";
import type { Camion } from "../types/Camion";
import { createcamion } from "../../service/CamionService";

interface CamionFormData {
    modele: string;
    matricule: string;
    kilometrage: string;
    status: string;
}

export default function CreateCamion() {
    const [formData, setFormData] = useState<CamionFormData>({
        modele: "",
        matricule: "",
        kilometrage: "",
        status: "Disponible",
    });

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

        const newCamion = {
            modele: formData.modele,
            matricule: Number(formData.matricule),
            kilometrage: Number(formData.kilometrage),
            status: formData.status,
        };

        const result = await createcamion(newCamion);

        console.log(result);

        setFormData({
            modele: "",
            matricule: "",
            kilometrage: "",
            status: "Disponible",
        });
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md space-y-4 rounded-xl border p-6"
        >
            <h2 className="text-xl font-bold">Ajouter un camion</h2>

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
                    placeholder="Ex: Mercedes Actros"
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
                    placeholder="Ex: 12345"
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
                    placeholder="Ex: 120000"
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
                    className="w-full rounded-md border p-2"
                >
                    <option value="available">available</option>
                    <option value="maintenance">en maintenance</option>
                    <option value="on_tragect">on tragect</option>
                </select>
                
            </div>

            <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Ajouter le camion
            </button>
        </form>
    );
}