
import { useNavigate } from "react-router-dom";
import { createRemorque } from "../../service/remorque.service";
import RemorqueForm from "./RemorqueForm";
import "../../style/RemorqueForm.css";

export default function CreateRemorque() {
    const navigate = useNavigate();

    async function handleCreate(data: {
        type: string;
        matricule: number;
        chargeMax: number;
        status: "available" | "maintenance" | "on_tragect";
    }) {
        await createRemorque(data);
        navigate("/dashboard/remorques");
    }

    return (
        <div className="remorque-form-page">
            <h1>Create Remorque</h1>
            <p>Add a new trailer to your fleet.</p>

            <RemorqueForm
                onSubmit={handleCreate}
                buttonText="Create Remorque"
            />
        </div>
    );
}
