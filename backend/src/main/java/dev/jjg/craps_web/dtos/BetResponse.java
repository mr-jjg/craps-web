package dev.jjg.craps_web.dtos;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import dev.jjg.craps_web.gameinfo.Bet;
import dev.jjg.craps_web.serialization.BetSerializer;

import java.util.Map;

public class BetResponse {
    @JsonSerialize(using = BetSerializer.class)
    private Map<Bet, Integer> betAmounts;
    
    public Map<Bet, Integer> getBetAmounts() {
        return betAmounts;
    }
    
    public void setBetAmounts(Map<Bet, Integer> betAmounts) {
        this.betAmounts = betAmounts;
    }
}
