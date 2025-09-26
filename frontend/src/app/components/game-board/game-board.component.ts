import { Component, OnInit } from '@angular/core';
import { BetService } from '../../services/bet.service';
import { BetAmounts } from '../../models/bet-amounts';
import { NgFor } from '@angular/common';
import { ChipService } from '../../services/chip.service';
import { TableService } from '../../services/table.service';
import { Player } from '../../models/player';

@Component({
  selector: 'app-game-board',
  imports: [ NgFor ],
  templateUrl: './game-board.component.html',
  styleUrl: './game-board.component.css'
})
export class GameBoardComponent implements OnInit {

  betAmounts: BetAmounts = {};
  table: Player[] = [];

  constructor(
    private betService: BetService, 
    private chipService: ChipService,
    private tableService: TableService) 
    { console.log('Constructing the GameBoardComponent');
  }

  ngOnInit(): void {
    this.betService.betAmounts$.subscribe((updatedBets) => {
      this.betAmounts = updatedBets;
      console.log('Subscriber in GameBoardComponent received updated betAmounts');
    });
    this.tableService.table$.subscribe((table) => {
      this.table = table;
      console.log('Subscriber in GameBoardComponent received updated table');
    });
  }

  onBetClick(event: MouseEvent): void {
    const betData = this.getBetData(event.target as HTMLElement);
  
    if (!betData) {
      return;
    }
  
    const { betString, chipContainer } = betData; // Destructuring the chipcontainer for use in template
    const chipValue: number = this.chipService.getSelectedChip();
  
    if (event.type === 'click') {
      this.betService.incrementBet(betString, chipValue);
    } else if (event.type === 'contextmenu') {
      event.preventDefault();
      this.betService.decrementBet(betString, chipValue);
    }
  
    const totalBetAmount = this.betService.getTotalBetAmount(betString);

    console.log('At the end of the onBetClick method:');
    console.log('betAmounts:', this.betAmounts);
  }

  private getBetData(target: HTMLElement): { betString: string; betDiv: HTMLElement; chipContainer: HTMLElement } | null {
    const betDiv = target.closest('div');
    if (!betDiv) {
      console.warn('No betDiv found.');
      return null;
    }
  
    const betString = betDiv.getAttribute('data-bet');
    if (!betString) {
      console.warn('Invalid or missing bet value.');
      return null;
    }
  
    const chipContainer = betDiv.querySelector('.chip-container') as HTMLElement;
    if (!chipContainer) {
      console.warn('No chip-container found.');
      return null;
    }
  
    return { betString, betDiv, chipContainer };
  }

  getRenderableChips(betString: string | null): { value: number }[] {
    const validBetString = betString || 'NO_BET';
    const betAmount = this.betAmounts[validBetString];
    const chipsForBet = this.chipService.chipChange(betAmount);

    /*
    console.log('Rendering the bet amounts object:', this.betAmounts);
    console.log('Rendering chips for:', betString);
    console.log('Total bet amount for this bet:', betAmount);
    console.log('Chips for this bet:', chipsForBet);
    */

    let returnObject = Object.entries(chipsForBet)
      .filter(([key, value]) => Number(value) > 0)
      .flatMap(([key, value]) => Array(Number(value)).fill({ value: Number(key)}))
      .sort((a, b) => b.value - a.value);

    console.log('This is the return object:', returnObject);

    return returnObject;
  }
}