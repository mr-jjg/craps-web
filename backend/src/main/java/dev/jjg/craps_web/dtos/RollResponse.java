package dev.jjg.craps_web.dtos;

public class RollResponse {
    
    int[] dice;
    
    public RollResponse(int die1, int die2) {
        this.dice = new int[]{die1, die2};
    }
    
    public int[] getDice() {
        return dice;
    }
}
