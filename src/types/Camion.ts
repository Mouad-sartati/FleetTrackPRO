
export type VehicleStatus =
  | "disponible"
  | "en_maintenance"
  | "indisponible";

export interface Remorque {
  _id: string;
  type: string;
  matricule: number;
  chargeMax: number;
  status: VehicleStatus;
}
