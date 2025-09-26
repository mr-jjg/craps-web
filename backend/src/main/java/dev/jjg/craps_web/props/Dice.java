package dev.jjg.craps_web.props;

import java.util.Random;

public class Dice {
    
    private int die1;
    private int die2;
    
    public void rollDice() {
        
        Random random = new Random();
        die1 = random.nextInt(6) + 1;
        die2 = random.nextInt(6) + 1;
    }
    
    public int getDiceTotal() {
        return die1 + die2;
    }
    
    public int getDie1() {
        return die1;
    }
    
    public int getDie2() {
        return die2;
    }
}
