import { Component, OnInit } from '@angular/core';
import { PlayerService } from '../../services/player.service';

@Component({
  selector: 'app-player',
  imports: [],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent implements OnInit {

  name: string = '';

  constructor(private playerService: PlayerService) { }

  ngOnInit(): void {
    console.log('Initializing PlayerComponent');
    this.name = this.playerService.getPlayerName();
  }
}
