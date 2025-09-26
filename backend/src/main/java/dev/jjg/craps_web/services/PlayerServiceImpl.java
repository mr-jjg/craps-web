package dev.jjg.craps_web.services;

import dev.jjg.craps_web.actors.Player;
import dev.jjg.craps_web.repositories.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PlayerServiceImpl implements PlayerService {
    private final PlayerRepository playerRepository;
    
    @Autowired
    public PlayerServiceImpl(PlayerRepository playerRepository) {
        this.playerRepository = playerRepository;
    }
    
    @Override
    public void initializePlayer(String playerName) {
        playerRepository.initializePlayer(playerName);
    }
    
    @Override
    public Player getPlayer() {
        return playerRepository.getPlayer();
    }
}
