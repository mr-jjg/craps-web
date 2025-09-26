import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

import { Bet } from '../models/bet';
import { BetAmounts } from '../models/bet-amounts';
import { BetsResponse } from '../models/bets-response';

@Injectable({
  providedIn: 'root'
})
export class BetService {
  private betAmountsSubject = new BehaviorSubject<BetAmounts>(this.initializeBetAmounts());
  betAmounts$ = this.betAmountsSubject.asObservable();

  private readonly gameBoardUrl: string = '/api/bets';

  constructor(private http: HttpClient) {
    console.log('Constructing the BetService');
  }

  // Public Methods
  postBets(): Observable<void> {
    const postBetsUrl = `${this.gameBoardUrl}/postBets`;

    const betAmounts = this.betAmountsSubject.getValue();
    const payload: BetsResponse = { betAmounts };
    console.log('Posting bets. This is the payload:', payload);

    return this.http.post<void>(postBetsUrl, payload).pipe(
      tap(() => console.log('Bets posted successfully!'))
    );
  }

  getBets(): Observable<BetsResponse> {
    const getBetsUrl = `${this.gameBoardUrl}/getBets`;

    return this.http.get<BetsResponse>(getBetsUrl).pipe(
      tap((response) => {
        const betAmounts: BetAmounts = response.betAmounts;
        this.betAmountsSubject.next(betAmounts);
        console.log('Updated betAmounts from backend:', betAmounts);
      })
    );
  }

  updateBets(updatedBets: BetAmounts): void {
    this.betAmountsSubject.next(updatedBets);
    console.log('Bets updated:', updatedBets);
  }

  getTotalBetAmount(betString: string): number {
    const betAmounts = this.betAmountsSubject.getValue();
    return betAmounts[betString] || 0;
  }

  incrementBet(bet: string, value: number): void {
    const currentBets = this.betAmountsSubject.getValue();
    const betKey = this.validateBetKey(bet);

    if (betKey) {
      currentBets[betKey] += value;
      this.betAmountsSubject.next(currentBets);
      console.log(`${betKey} incremented:`, currentBets[betKey]);
    } else {
      console.warn(`Invalid bet key: ${bet}`);
    }
  }

  decrementBet(bet: string, value: number): void {
    const currentBets = this.betAmountsSubject.getValue();
    const betKey = this.validateBetKey(bet);

    if (betKey && currentBets[betKey] >= value) {
      currentBets[betKey] -= value;
      this.betAmountsSubject.next(currentBets);
      console.log(`${betKey} decremented:`, currentBets[betKey]);
    } else {
      console.warn(`Invalid or non-positive bet key: ${bet}`);
    }
  }

  // Private Methods
  private initializeBetAmounts(): BetAmounts {
    const initialBets: BetAmounts = {};

    Object.keys(Bet).forEach((key) => {
      const betKey = key as keyof typeof Bet;
      initialBets[Bet[betKey]] = 0;
    });

    return initialBets;
  }

  private validateBetKey(bet: string): string | null {
    const betKey = Bet[bet as keyof typeof Bet];
    return Object.values(Bet).includes(betKey) ? betKey : null;
  }
}