import { Component } from '@angular/core';
import { ChipAmounts } from '../../models/chip-amounts';
import { Chip } from '../../models/chip';
import { ChipService } from '../../services/chip.service';

@Component({
  selector: 'app-chip',
  imports: [],
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.css'
})
export class ChipComponent {

  constructor(private chipService: ChipService) {
  }

  onChipClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const chipSpan = target.closest('span');

    if (!chipSpan) {
      console.warn('No betDiv found.');
      return;
    }

    const chipString = chipSpan.getAttribute('data-chip');

    if (!chipString) {
      console.warn('Invalid or missing bet value.');
      return;
    }

    this.chipService.setSelectedChip(chipString, chipSpan);
  }
}
