import { Component, OnInit } from '@angular/core';
import { CharacterServices } from '../../../../core/services/CharacterServices';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { Characters } from '../../../../core/models/characters';

@Component({
  selector: 'app-character-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css',
  standalone: true
})
export class CharacterList implements OnInit {

pagenumber: number = 1;
isloading: boolean = true;
characters: Characters | undefined;
searchTerm: string = '';
isSearching: boolean = false;

constructor(private characterService: CharacterServices) { }
  
  ngOnInit(): void {
    this.getCharacters();
  }
  
  getCharacters(): void {
    this.isloading = true;
    this.characterService.getCharacters(this.pagenumber).pipe(finalize(() => this.isloading = false)).subscribe(
      (response) => {
       this.characters = response;
       this.pagenumber++;
      },
      (error) => {
        console.error('Error fetching characters:', error);
      }
    );  
  }

  searchCharacters(): void {
    if (this.searchTerm.trim() === '') {
      this.isSearching = false;
      this.pagenumber = 1;
      this.getCharacters();
      return;
    }

    this.isloading = true;
    this.isSearching = true;
    this.characterService.searchCharactersByName(this.searchTerm.trim()).pipe(finalize(() => this.isloading = false)).subscribe(
      (response) => {
        this.characters = response;
      },
      (error) => {
        console.error('Error searching characters:', error);
        this.characters = undefined;
      }
    );
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.isSearching = false;
    this.pagenumber = 1;
    this.getCharacters();
  }
} 
