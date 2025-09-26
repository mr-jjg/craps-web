import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, tap } from 'rxjs';

import { Player } from '../models/player';
import { Phase } from '../models/phase';
import { GameSetupResponse } from '../models/game-setup-response';
import { GameResponse } from '../models/game-response';

import { PlayerService } from './player.service';
import { TableService } from './table.service';
import { GameStateService } from './game-state.service';
import { BetService } from './bet.service';
import { BetsResponse } from '../models/bets-response';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly gameUrl: string = '/api/game';

  constructor(
    private http: HttpClient,
    private playerService: PlayerService,
    private tableService: TableService,
    private gameStateService: GameStateService,
    private betService: BetService
  ) {
    console.log('Constructing the GameService');
  }

  // Public Methods
  gameSetup(inputName: string, selectTableSize: number): void {
    this.playerService.setPlayerName(inputName);

    const setupUrl = `${this.gameUrl}/gameSetup`;
    const payload = {
      playerName: inputName,
      tableSize: selectTableSize
    };

    this.http.post<GameSetupResponse>(setupUrl, payload).subscribe(
      (response) => {
        console.log('Response from backend:', response);

        const table = this.mapTableResponse(response.table);
        const { shooterIndex, point, phase } = response;

        console.log('Setting the table:');
        this.tableService.setTable(table);
        this.tableService.setShooter(shooterIndex);

        console.log('Initializing game state:');
        this.gameStateService.initializeGameState(point, phase);
      },
      (error) => console.error('Error communicating with backend:', error)
    );
  }

  handlePhase(dice: number[]): void {
    this.executePhase(dice).subscribe({
      next: () => console.log('Phase handled successfully.'),
      error: (error) => console.log('Error in handlePhase workflow:', error)
    });
  }

  // Private Methods
  private mapTableResponse(tableData: { name: string }[]): Player[] {
    return tableData.map((data) => {
      const player = new Player();
      player.setName(data.name);
      return player;
    });
  }

  private executePhase(dice: number[]): Observable<BetsResponse> {
    return this.betService.postBets().pipe(
      tap(() => console.log('Bets posted successfully.')),
      switchMap(() => this.processDice(dice)),
      switchMap(() => this.betService.getBets()),
      tap(() => console.log('Updated bets fetched successfully.'))
    );
  }

  private processDice(dice: number[]): Observable<GameResponse> {
    const handlePhaseUrl = `${this.gameUrl}/handlePhase`;
    return this.http.post<GameResponse>(handlePhaseUrl, dice).pipe(
      tap((response) => {
        console.log('Dice processed. Updating game state.');
        const { shooterIndex, point, phase } = response;
        this.tableService.setShooter(shooterIndex);
        this.gameStateService.setPoint(point);
        this.gameStateService.setPhase(phase);
      })
    );
  }
}
