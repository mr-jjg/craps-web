package dev.jjg.craps_web.controllers;

import dev.jjg.craps_web.dtos.BetRequest;
import dev.jjg.craps_web.dtos.BetResponse;
import dev.jjg.craps_web.gameinfo.Bet;
import org.springframework.web.bind.annotation.*;

import java.util.EnumMap;
import java.util.Map;

@RequestMapping("/api/bets")
@RestController
public class BetsController {
    
    private Map<Bet, Integer> storedBets = new EnumMap<>(Bet.class);
    
    @PostMapping("/postBets")
    public void postBets(@RequestBody BetRequest request) {
        
        System.out.println("In the postBets method");
        // System.out.println("Here is the request: " + request); TESTING THE DATA
        Map<Bet, Integer> betAmounts = request.getBetAmounts();
        
        if (betAmounts != null) {
            storedBets.putAll(betAmounts);
            System.out.println("Received bets: " + storedBets);
        } else {
            System.out.println("No bets received.");
        }
    }
    
    @GetMapping("/getBets")
    public BetResponse getBets() {
        System.out.println("In the getBets method");
        BetResponse response = new BetResponse();
        
        response.setBetAmounts(storedBets);
        System.out.println("Returning bets: " + storedBets);
        
        return response;
    }
}
