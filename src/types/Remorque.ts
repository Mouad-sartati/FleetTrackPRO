
export type VehicleStatus =
  | "available"
  | "maintenance"
  | "on_tragect";

export interface Remorque {
  _id: string;
  type: string;
  matricule: number;
  chargeMax: number;
  status: VehicleStatus;
}
