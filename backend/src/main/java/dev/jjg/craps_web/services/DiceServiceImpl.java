package dev.jjg.craps_web.services;

import dev.jjg.craps_web.props.Dice;
import org.springframework.stereotype.Service;

@Service
public class DiceServiceImpl implements DiceService {
    
    private final Dice dice = new Dice();
    
    @Override
    public int[] rollDice() {
        dice.rollDice();
        return new int[]{dice.getDie1(), dice.getDie2()};
    }
    
    @Override
    public int getDiceTotal() {
        return dice.getDiceTotal();
    }
}
