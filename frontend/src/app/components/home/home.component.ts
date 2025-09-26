import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { NgForm } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { RegExpMatcher, englishDataset, englishRecommendedTransformers } from 'obscenity';
import { Router } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  tableSizeArray: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
  
  constructor(private gameService: GameService, private router: Router) { }

  onSubmit(form: NgForm) {
    const inputName: string = form.value.name;
    const selectTableSize: number = form.value.tableSize;

    // Check if player name matches an inappropriate word.
    const matcher = new RegExpMatcher({
      ...englishDataset.build(),
      ...englishRecommendedTransformers,
    });

    const hasMatch = matcher.hasMatch(inputName);
    if (hasMatch) {
      // Invalidate form for innapropriate player name.
      form.controls['name'].setErrors({ innappropriateName: true });

    } else if (form.valid) {

      // Call the game.service to send data to the backend.
      this.gameService.gameSetup(inputName, selectTableSize);
      
      // Router to the game component.
      this.router.navigate(['/game']);

    } else {
      console.log("onSubmit: unhandled logic ERROR");
    }
  }
}
