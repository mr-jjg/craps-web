package dev.jjg.craps_web.services;

import dev.jjg.craps_web.gameinfo.GameState;
import dev.jjg.craps_web.gameinfo.Phase;

public interface GameStateService {
    void initializeGameState();
    GameState getGameState();
    int getPoint();
    void setPoint(int point);
    Phase getPhase();
    void setComeOutPhase();
    void setPointPhase();
}
