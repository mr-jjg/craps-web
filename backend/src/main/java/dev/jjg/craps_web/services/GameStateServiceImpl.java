package dev.jjg.craps_web.services;

import dev.jjg.craps_web.gameinfo.GameState;
import dev.jjg.craps_web.gameinfo.Phase;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GameStateServiceImpl implements GameStateService {
    
    private GameState gameState;
    
    @Autowired
    public GameStateServiceImpl() {
        this.gameState = new GameState();
    }
    
    @Override
    public void initializeGameState() {
        gameState.initializeGameState();
    }
    
    @Override
    public GameState getGameState() {
        return gameState;
    }
    
    @Override
    public int getPoint() {
        return gameState.getPoint();
    }
    
    @Override
    public void setPoint(int point) {
        gameState.setPoint(point);
    }
    
    @Override
    public Phase getPhase() {
        return gameState.getPhase();
    }
    
    @Override
    public void setComeOutPhase() {
        gameState.setComeOutPhase();
    }
    
    @Override
    public void setPointPhase() {
        gameState.setPointPhase();
    }
    
    
}
