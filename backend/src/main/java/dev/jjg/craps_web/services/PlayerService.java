package dev.jjg.craps_web.services;

import dev.jjg.craps_web.actors.Player;

public interface PlayerService {
    
    void initializePlayer(String playerName);
    
    Player getPlayer();
}
