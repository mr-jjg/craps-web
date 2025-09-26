package dev.jjg.craps_web.controllers;

import dev.jjg.craps_web.dtos.GameSetupRequest;
import dev.jjg.craps_web.dtos.GameSetupResponse;
import dev.jjg.craps_web.services.GameSetupService;
import dev.jjg.craps_web.services.GameStateService;
import dev.jjg.craps_web.services.TableService;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api/game")
@RestController
public class GameSetupController {
    
    private final GameSetupService gameSetupService;
    private final TableService tableService;
    private final GameStateService gameStateService;
    
    public GameSetupController(GameSetupService gameSetupService, TableService tableService, GameStateService gameStateService) {
        this.gameSetupService = gameSetupService;
        this.tableService = tableService;
        this.gameStateService = gameStateService;
    }
    
    @PostMapping("/gameSetup")
    public GameSetupResponse gameSetup(@RequestBody GameSetupRequest request) {
        
        String playerName = request.getPlayerName();
        System.out.println("Received player name: " + playerName);
        
        int tableSize = request.getTableSize();
        System.out.println("Received table size: " + tableSize);

        gameSetupService.setTable(playerName, tableSize);
        
        // Return the response DTO
        GameSetupResponse response = new GameSetupResponse();
        response.setTable(tableService.getTable());
        response.setShooterIndex(tableService.getShooterIndex());
        response.setPoint(gameStateService.getPoint());
        response.setPhase(gameStateService.getPhase());
        return response;
    }
}
