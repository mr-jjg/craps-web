import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  playerName: string = '';
  
  constructor() { }

  getPlayerName(): string {
    console.log('getPlayerName returning: ' + this.playerName);
    return this.playerName;
  }

  setPlayerName(name: string):void {
    this.playerName = name;
    console.log("setPlayerName: " + this.playerName);
    
  }
}