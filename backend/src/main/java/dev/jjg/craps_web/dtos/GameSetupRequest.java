package dev.jjg.craps_web.dtos;

public class GameSetupRequest {
    private String playerName;
    private int tableSize;
    
    public String getPlayerName() {
        return playerName;
    }
    
    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }
    
    public int getTableSize() {
        return tableSize;
    }
    
    public void setTableSize(int tableSize) {
        this.tableSize = tableSize;
    }
}
