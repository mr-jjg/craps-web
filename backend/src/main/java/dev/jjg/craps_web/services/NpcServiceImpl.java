package dev.jjg.craps_web.services;

import dev.jjg.craps_web.actors.Player;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class NpcServiceImpl implements NpcService {
    
    private final Random random = new Random();
    
    @Override
    public List<Player> initializeNpcs(int seats) {
        List<Player> returnTable = new ArrayList<>();
        NpcList npcList = new NpcList();
        
        for (int i = 0; i < seats; i++) {
            int randomIndex = random.nextInt(npcList.size());
            returnTable.add(new Player(npcList.get(randomIndex)));
            npcList.remove(randomIndex);
        }
        
        return returnTable;
    }
    
    private static class NpcList extends ArrayList<String> {
        public NpcList() {
            super(List.of(
                    "Ace Malone", "Lucky Luna", "Big Bill Baxter", "Diamond Dave",
                    "Ruby Rivers", "Charlie Chips", "Betsy Bagel", "Gamblin' Greg",
                    "Vinnie Vegas", "Wild Card Wendy", "Johnny Jackpot", "Sneaky Sam",
                    "Miss Lady Luck", "Fortune Frank", "Rollin' Rita", "Cashout Charlie",
                    "Dizzy Dice", "High Roller Hailey", "Casino Carl", "Perfect Pair Pete"
            ));
        }
    }
}

