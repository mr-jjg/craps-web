package dev.jjg.craps_web.serialization;

import com.fasterxml.jackson.databind.ObjectMapper;
import dev.jjg.craps_web.dtos.BetRequest;

import static org.junit.jupiter.api.Assertions.*;

public class BetDeserializerTest {
    public static void main(String[] args) throws Exception {
        String json = "{ \"PASS_LINE_BET\": 1, \"DONT_PASS_BET\": 2 }";
        
        ObjectMapper mapper = new ObjectMapper();
        BetRequest request = mapper.readValue(json, BetRequest.class);
        System.out.println(request);
    }
}