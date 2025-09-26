import { Phase } from "./phase";
import { Player } from "./player";

export interface GameSetupResponse {    
    players: Player[];
    table: Player[];
    shooterIndex: number;
    point: number;
    phase: Phase;
}
