package dev.jjg.craps_web.services;

import dev.jjg.craps_web.actors.Player;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class TableServiceImpl implements TableService {
    
    private List<Player> table;
    private int shooterIndex;
    
    @Override
    public void initializeTable() {
        table = new ArrayList<>();
    }
    
    @Override
    public List<Player> getTable() {
        return table;
    }
    
    @Override
    public void addPlayer(Player player) {
        table.add(player);
    }
    
    @Override
    public void addPlayers(List<Player> players) {
        table.addAll(players);
    }
    
    @Override
    public void initializeShooterIndex() {
        Random random = new Random();
        shooterIndex = random.nextInt(table.size());
    }
    
    @Override
    public void rotateShooterIndex() {
        
        if (shooterIndex == table.size() - 1) {
            shooterIndex = 0;
        } else {
            shooterIndex++;
        }
    }
    
    @Override
    public int getShooterIndex() {
        return shooterIndex;
    }
}
