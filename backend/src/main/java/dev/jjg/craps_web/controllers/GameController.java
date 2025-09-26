package dev.jjg.craps_web.controllers;

import dev.jjg.craps_web.dtos.GameResponse;
import dev.jjg.craps_web.services.GameLogicService;
import dev.jjg.craps_web.services.GameStateService;
import dev.jjg.craps_web.services.TableService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequestMapping("/api/game")
@RestController
public class GameController {
    private final GameLogicService gameLogicService;
    private final TableService tableService;
    private final GameStateService gameStateService;
    
    public GameController(GameLogicService gameLogicService, TableService tableService, GameStateService gameStateService) {
        this.gameLogicService = gameLogicService;
        this.tableService = tableService;
        this.gameStateService = gameStateService;
    }
    
    @PostMapping("/handlePhase")
    public GameResponse handlePhase(@RequestBody int[] diceResult) {
        // System.out.println("handlePhase diceresult: " + diceResult[0] + ", " + diceResult[1]);
        String message = gameLogicService.handlePhase(diceResult);
        
        GameResponse gameResponse = new GameResponse(message);
        gameResponse.setShooterIndex(tableService.getShooterIndex());
        gameResponse.setPoint(gameStateService.getPoint());
        gameResponse.setPhase(gameStateService.getPhase());
        
        
        return gameResponse;
    }
}
