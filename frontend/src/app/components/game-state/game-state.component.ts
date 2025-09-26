import { Component, OnInit } from '@angular/core';
import { GameStateService } from '../../services/game-state.service';
import { Phase } from '../../models/phase';

@Component({
  selector: 'app-game-state',
  imports: [],
  templateUrl: './game-state.component.html',
  styleUrl: './game-state.component.css'
})
export class GameStateComponent implements OnInit {
  point: number = 0;
  phase: Phase = Phase.COME_OUT;

  constructor(private gameStateService: GameStateService) { console.log('Constructing the GameStateComponent')}

  ngOnInit() {
    this.gameStateService.getPoint().subscribe((data) => {
      console.log('Point updated:', data);
      this.point = data;
    });
    this.gameStateService.getPhase().subscribe((data) => {
      console.log('Phase updated:', data);
      this.phase = data;
    });
  }

}
