package dev.jjg.craps_web.controllers;

import dev.jjg.craps_web.dtos.RollResponse;
import dev.jjg.craps_web.services.DiceService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequestMapping("/api")
@RestController
public class DiceController {
    
    private final DiceService diceService;
    
    public DiceController(DiceService diceService) {
        this.diceService = diceService;
    }
    
    @GetMapping("/rollDice")
    public RollResponse rollDice() {
        int[] diceResult = diceService.rollDice();
        
        return new RollResponse(diceResult[0], diceResult[1]);
    }
}
