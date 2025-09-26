package dev.jjg.craps_web.repositories;

import dev.jjg.craps_web.actors.Player;

public interface PlayerRepository {
    
    void initializePlayer(String playerName);
    
    Player getPlayer();
}
