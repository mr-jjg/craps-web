package dev.jjg.craps_web.services;

import org.springframework.stereotype.Service;

@Service
public class GameSetupServiceImpl implements GameSetupService {
    
    private final PlayerService playerService;
    private final TableService tableService;
    private final NpcService npcService;
    private final GameStateService gameStateService;
    
    public GameSetupServiceImpl(PlayerService playerService,
                                TableService tableService,
                                NpcService npcService,
                                GameStateService gameStateService) {
        
        this.playerService = playerService;
        this.tableService = tableService;
        this.npcService = npcService;
        this.gameStateService = gameStateService;
    }
    
    @Override
    public void setTable(String playerName, int tableSize) {
        
        playerService.initializePlayer(playerName);
        tableService.initializeTable();
        tableService.addPlayer(playerService.getPlayer());
        tableService.addPlayers(npcService.initializeNpcs(tableSize - 1));
        tableService.initializeShooterIndex();
        gameStateService.initializeGameState();
    }
}
