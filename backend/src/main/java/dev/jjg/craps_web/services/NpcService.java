package dev.jjg.craps_web.services;

import dev.jjg.craps_web.actors.Player;

import java.util.List;

public interface NpcService {
    
    List<Player> initializeNpcs(int seats);
}
