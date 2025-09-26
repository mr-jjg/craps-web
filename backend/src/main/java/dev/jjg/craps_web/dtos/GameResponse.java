package dev.jjg.craps_web.dtos;

import dev.jjg.craps_web.gameinfo.Phase;

public class GameResponse {
    private String message;
    private int shooterIndex;
    private int point;
    private Phase phase;
    
    public GameResponse(String message) {
        this.message = message;
    }
    
    public int getShooterIndex() {
        return shooterIndex;
    }
    
    public void setShooterIndex(int shooterIndex) {
        this.shooterIndex = shooterIndex;
    }
    
    public int getPoint() {
        return point;
    }
    
    public void setPoint(int point) {
        this.point = point;
    }
    
    public Phase getPhase() {
        return phase;
    }
    
    public void setPhase(Phase phase) {
        this.phase = phase;
    }
}
