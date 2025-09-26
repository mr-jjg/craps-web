package dev.jjg.craps_web.services;

import dev.jjg.craps_web.actors.Player;

import java.util.List;

public interface TableService {
    
    void initializeTable();
    
    List<Player> getTable();
    
    void addPlayer(Player player);
    
    void addPlayers(List<Player> players);
    
    void initializeShooterIndex();
    
    void rotateShooterIndex();
    
    int getShooterIndex();
}
