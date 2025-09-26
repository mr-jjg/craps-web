import { Component, OnInit } from '@angular/core';
import { DiceService } from '../../services/dice.service';

@Component({
  selector: 'app-dice',
  imports: [],
  templateUrl: './dice.component.html',
  styleUrl: './dice.component.css'
})
export class DiceComponent implements OnInit {
  die1: number = 0;
  die2: number = 0;

  constructor(private diceService: DiceService) { console.log('Constructing the DiceComponent') }

  ngOnInit(): void {
    this.diceService.getDie1().subscribe((data) => {
      console.log('Dice 1 updated:', data);
      this.die1 = data;
    });
    this.diceService.getDie2().subscribe((data) => {
      console.log('Dice 2 updated:', data);
      this.die2 = data;
    });
  }

  onClick() {
    this.diceService.rollDice()
  }

}
