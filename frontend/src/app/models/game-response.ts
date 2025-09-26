import { Phase } from "./phase";

export interface GameResponse {
    message: string;
    shooterIndex: number;
    point: number;
    phase: Phase;

}
