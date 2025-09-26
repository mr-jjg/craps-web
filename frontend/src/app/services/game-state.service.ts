import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Phase } from '../models/phase';

@Injectable({
  providedIn: 'root'
})
export class GameStateService {
  private pointSubject = new BehaviorSubject<number>(0);
  point$ = this.pointSubject.asObservable();

  // At this point I think the phase needs to be an enum because it will only have so many phases, and they will be exact strings.
  private phaseSubject = new BehaviorSubject<Phase>(Phase.COME_OUT);
  phase$ = this.phaseSubject.asObservable();

  constructor() { }
  
  initializeGameState(point: number, phase: Phase) {
    this.pointSubject.next(point);
    this.phaseSubject.next(phase);
  }

  // This I need to update to recieve new data when the dice are rolled and the game updates.
  getPoint() {
    return this.point$;
  }

  setPoint(point: number): void {
    this.pointSubject.next(point);
  }

  getPhase() {
    return this.phase$;
  }

  setPhase(phase: Phase): void {
    this.phaseSubject.next(phase);
  }
}
