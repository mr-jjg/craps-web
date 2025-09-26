package dev.jjg.craps_web.gameinfo;

public class GameState {
    int point;
    Phase phase;
    
    public GameState() {
    }
    
    public void initializeGameState() {
        point = 0;
        phase = Phase.COME_OUT;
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
    
    public void setComeOutPhase() {
        this.phase = Phase.COME_OUT;
    }
    
    public void setPointPhase() {
        this.phase = Phase.POINT;
    }
}