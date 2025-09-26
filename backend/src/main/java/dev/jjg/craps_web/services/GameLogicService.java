package dev.jjg.craps_web.services;

public interface GameLogicService {
    String handlePhase(int[] diceResult);
    String handleComeOutPhase(int[] diceResult);
    String handlePointPhase(int[] diceResult);
}
