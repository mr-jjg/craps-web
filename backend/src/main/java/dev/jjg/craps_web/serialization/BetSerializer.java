package dev.jjg.craps_web.serialization;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import dev.jjg.craps_web.gameinfo.Bet;

import java.io.IOException;
import java.util.Map;

public class BetSerializer extends JsonSerializer<Map<Bet, Integer>> {
    
    @Override
    public void serialize(Map<Bet, Integer> betMap,
                          JsonGenerator jsonGenerator,
                          SerializerProvider serializerProvider) throws IOException {
        jsonGenerator.writeStartObject();
        
        for (Map.Entry<Bet, Integer> entry : betMap.entrySet()) {
            String key = entry.getKey().name();
            Integer value = entry.getValue();
            jsonGenerator.writeNumberField(key, value);
        }
        
        jsonGenerator.writeEndObject();
    }
}
