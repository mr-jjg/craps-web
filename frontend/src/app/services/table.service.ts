import { Injectable } from '@angular/core';
import { Player } from '../models/player';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TableService {
  private tableSubject = new BehaviorSubject<Player[]>([]);
  table$ = this.tableSubject.asObservable();

  private shooterIndexSubject = new BehaviorSubject<number>(-1);
  shooterIndex$ = this.shooterIndexSubject.asObservable();

  constructor() { }

  getTable(): Observable<Player[]> {
    return this.table$;
  }

  setTable(table: Player[]): void {
    this.tableSubject.next(table);
    console.log('Setting the table:');
  }

  addPlayer(player: Player) {
    const currentTable = this.tableSubject.getValue();
    const updatedTable = [...currentTable, player];
    this.tableSubject.next(updatedTable);
  }

  getShooter(): Observable<number> {
    return this.shooterIndex$;
  }

  setShooter(index: number): void {
    this.shooterIndexSubject.next(index);
  }
}
