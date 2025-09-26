package dev.jjg.craps_web.dtos;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import dev.jjg.craps_web.gameinfo.Bet;
import dev.jjg.craps_web.serialization.BetDeserializer;

import java.util.Map;

public class BetRequest {
    
    @JsonDeserialize(using = BetDeserializer.class)
    private Map<Bet, Integer> betAmounts;
    
    public Map<Bet, Integer> getBetAmounts() {
        return betAmounts;
    }
    
    public void setBetAmounts(Map<Bet, Integer> betAmounts) {
        this.betAmounts = betAmounts;
    }
    
    @Override
    public String toString() {
        return "BetRequest{" +
                "betAmounts=" + betAmounts +
                '}';
    }
}
