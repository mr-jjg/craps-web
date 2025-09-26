package dev.jjg.craps_web.repositories;

import dev.jjg.craps_web.actors.Player;
import org.springframework.stereotype.Repository;

@Repository
public class PlayerRepositoryImpl implements PlayerRepository {
    private Player player;
    
    @Override
    public void initializePlayer(String playerName) {
        this.player = new Player(playerName);
    }
    
    @Override
    public Player getPlayer() {
        return player;
    }
}
