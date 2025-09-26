import { Injectable } from '@angular/core';
import { Chip } from '../models/chip';
import { ChipAmounts } from '../models/chip-amounts';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChipService {
  selectedChip: Chip = Chip._0;
  private chipAmountsSubject = new BehaviorSubject<ChipAmounts>(this.initChipAmts());
  chipAmounts$ = this.chipAmountsSubject.asObservable();

  chipAmounts: ChipAmounts = {};
  private lastSelectedChipElement: HTMLElement | null = null;

  constructor() {
    console.log('Constructing the ChipService');
  }
  
  setSelectedChip(chipString: string, chipElement: HTMLElement) {
    const chipValue = Chip[chipString as keyof typeof Chip];
    if (chipValue === undefined) {
      console.warn('Invalid chip value:', chipString);
      return;
    }
    this.selectedChip = chipValue;

    // This below needs it's own private method.
    
    if (this.lastSelectedChipElement) {
      this.lastSelectedChipElement.classList.remove('selected-chip');
    }

    chipElement.classList.add('selected-chip');
    this.lastSelectedChipElement = chipElement;
  }

  getSelectedChip(): number {
    return this.selectedChip | Chip._0;
  }

  private initChipAmts(): ChipAmounts {
    const currentChipAmounts = this.chipAmountsSubject?.getValue() || {};

    if (Object.keys(currentChipAmounts).length === 0) {
      console.log('Chips initialized');
    } else {
      // console.log('Chips re-initialized');
    }

    const initialChips: ChipAmounts = {};

    Object.keys(Chip).forEach((key) => {
      const chipValue = Chip[key as keyof typeof Chip]; // Get the chip value
      if (!isNaN(chipValue)) { // Ensure it's a numeric key
        initialChips[chipValue] = 0; // Initialize the count to 0
      }
    });

    return initialChips;
  }

  chipChange(betAmount: number): ChipAmounts {
    // Start with the current state of chipAmounts
    let newChipAmounts: ChipAmounts = {};
    newChipAmounts = this.initChipAmts();
    let remainingAmount = betAmount;
  
    // Get the numeric values of the Chip enum in descending order
    const denominations = Object.values(Chip)
      .filter((value) => typeof value === 'number') // Filter out non-numeric values
      .sort((a, b) => b - a) as number[]; // Sort descending
  
    // Calculate chip counts for each denomination
    denominations.forEach((denomination) => {
      if (remainingAmount / denomination >= 1) {
        const count = Math.floor(remainingAmount / denomination);
        newChipAmounts[denomination] += count; // Update the chip count
        remainingAmount %= denomination; // Update the remaining amount
      }
    });
  
    // Emit the updated chipAmounts state
    this.chipAmountsSubject.next(newChipAmounts);
  
    // Return the updated chipAmounts
    // console.log('Chips changed service')
    return newChipAmounts;
  }

  
  
}
