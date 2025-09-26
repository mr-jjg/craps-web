package dev.jjg.craps_web.gameinfo;

public enum Phase {
    COME_OUT("Come Out Phase"),
    POINT("Point Phase");
    
    private final String description;
    
    Phase(String description) {
        this.description = description;
    }
    
    public String getDescription() {
        return description;
    }
}
