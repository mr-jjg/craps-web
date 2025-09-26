import { BetAmounts } from "./bet-amounts";

export interface PlayerBets {
    [playerName: string]: BetAmounts;
}
