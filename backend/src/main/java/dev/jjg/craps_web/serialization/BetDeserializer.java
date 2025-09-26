package dev.jjg.craps_web.serialization;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import dev.jjg.craps_web.gameinfo.Bet;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

public class BetDeserializer extends JsonDeserializer<Map<Bet, Integer>> {
    
    @Override
    public Map<Bet, Integer> deserialize(JsonParser parser, DeserializationContext context)
            throws IOException, JsonProcessingException {
        Map<String, Integer> rawMap = parser.readValueAs(Map.class);
        
        Map<Bet, Integer> betMap = new HashMap<>();
        
        for (Map.Entry<String, Integer> entry : rawMap.entrySet()) {
            Bet bet;
            try {
                bet = Bet.valueOf(entry.getKey());
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid Bet key: " + entry.getKey());
            }
            
            betMap.put(bet, entry.getValue());
        }
        
        return betMap;
    }
}
