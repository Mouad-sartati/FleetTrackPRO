import { useNavigate } from "react-router-dom";
import type { Camion } from "../../types/Camion";
interface Props {
    camions: Camion[];
}

export default function CamionList({ camions }: Props){
 const navigate = useNavigate();
    return (
        <div>
            <h2>Liste des camions</h2>

            <table>
                <thead>
                    <tr>
                        <th>Matricule</th>
                        <th>Modèle</th>
                        <th>Kilométrage</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {camions.map((camion) => (
                        <tr key={camion._id}>
                            <td>{camion.matricule}</td>
                            <td>{camion.modele}</td>
                            <td>{camion.kilometrage} km</td>
                            <td>{camion.status}</td>
                            <td><button onClick={() => navigate(`/dashboard/camion/edit/${camion._id}`)}>
                     edit
                </button></td>
                        </tr>
                        
                    ))}
                </tbody>
            </table>
        </div>
    );
}