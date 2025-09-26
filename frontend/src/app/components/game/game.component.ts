import { Component } from '@angular/core';
import { PlayerComponent } from '../player/player.component';
import { TableComponent } from '../table/table.component';
import { GameStateComponent } from "../game-state/game-state.component";
import { DiceComponent } from "../dice/dice.component";
import { GameBoardComponent } from "../game-board/game-board.component";
import { ChipComponent } from '../chip/chip.component';

@Component({
  selector: 'app-game',
  imports: [
    PlayerComponent, 
    TableComponent, 
    GameStateComponent, 
    DiceComponent, 
    GameBoardComponent,
    ChipComponent
  ],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {

  constructor() { }

}