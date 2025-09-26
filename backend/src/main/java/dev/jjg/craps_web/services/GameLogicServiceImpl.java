package dev.jjg.craps_web.services;

import dev.jjg.craps_web.gameinfo.Phase;
import org.springframework.stereotype.Service;

@Service
public class GameLogicServiceImpl implements GameLogicService {
    
    private final GameStateService gameStateService;
    private final TableService tableService;
    
    public GameLogicServiceImpl(GameStateService gameStateService, TableService tableService) {
        this.gameStateService = gameStateService;
        this.tableService = tableService;
    }
    
    @Override
    public String handlePhase(int[] diceResult) {
        Phase phase = gameStateService.getPhase();
        
        return switch (phase) {
            case COME_OUT -> handleComeOutPhase(diceResult);
            case POINT -> handlePointPhase(diceResult);
            default -> "Unknown phase. See GameLogicService -> handlePhase method";
        };
    }
    
    @Override
    public String handleComeOutPhase(int[] diceResult) {
        // System.out.println("handleComeOutPhase diceresult: " + diceResult[0] + ", " + diceResult[1]);
        
        int total = diceResult[0] + diceResult[1];
        
        if (total == 7 || total == 11) {
            return "Pass line and come bets win.";
        } else if (total == 2 || total == 3 || total == 12) {
            return "Don’t pass bets win (or push on 12) and pass line bets lose.";
        } else {
            gameStateService.setPoint(total);
            gameStateService.setPointPhase();
            return "Point is established.";
        }
    }
    
    @Override
    public String handlePointPhase(int[] diceResult) {
        // System.out.println("handlePointPhase diceresult: " + diceResult[0] + diceResult[1]);
        
        int total = diceResult[0] + diceResult[1];
        int point = gameStateService.getPoint();
        
        if (total == point) {
            gameStateService.setPoint(0);
            gameStateService.setComeOutPhase();
            return "Point made! Shooter wins.";
        } else if (total == 7) {
            gameStateService.setPoint(0);
            gameStateService.setComeOutPhase();
            tableService.rotateShooterIndex();
            return "Seven out! Shooter loses.";
        } else {
            return "Roll again.";
        }
    }
}
