export type PneuStatus = "good" | "worn" | "to_replace";

export interface Pneu {
  _id: string;
  camionId: string;
  type: string;
  position: string;
  kilometrage: number;
  kmLimite: number;
  profondeurSculpture: number;
  archived: boolean;
  status: PneuStatus;
}