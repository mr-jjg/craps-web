package dev.jjg.craps_web.dtos;

import dev.jjg.craps_web.actors.Player;
import dev.jjg.craps_web.gameinfo.Phase;

import java.util.List;

public class GameSetupResponse {
    private List<Player> table;
    private int shooterIndex;
    private int point;
    Phase phase;
    
    public List<Player> getTable() {
        return table;
    }
    
    public void setTable(List<Player> table) {
        this.table = table;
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
