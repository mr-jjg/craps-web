import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { RollResponse } from '../models/roll-response';
import { GameService } from './game.service';

@Injectable({
  providedIn: 'root'
})
export class DiceService {
  private die1Subject = new BehaviorSubject<number>(0);
  die1$ = this.die1Subject.asObservable();

  private die2Subject = new BehaviorSubject<number>(0);
  die2$ = this.die2Subject.asObservable();

  private gameUrl: string = '/api';

  constructor(private http: HttpClient, private gameService: GameService) { }
  
  rollDice() {
    const rollDiceUrl: string = this.gameUrl + '/rollDice'; // The endpoint for the response.message will be sent back from /api/game/handlePhase

    this.http.get<RollResponse>(rollDiceUrl).subscribe(
      (response) => {

        console.log('Setting the dice');
        this.die1Subject.next(response.dice[0]);
        this.die2Subject.next(response.dice[1]);

        // Pass to the game service to handle the results of the roll.
        this.gameService.handlePhase(response.dice);

      },
      (error) => {
        console.error('Error communicating with backend DiceController:', error);
      }
    );
  }

  getDie1() {
    return this.die1$;
  }

  getDie2() {
    return this.die2$;
  }
}
