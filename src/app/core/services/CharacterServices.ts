import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Characters } from '../models/characters';

@Injectable({
  providedIn: 'root'
})
export class CharacterServices {

  constructor(private http: HttpClient) { } 
  getCharacters(pega:number) : Observable<Characters> {
    return this.http.get<Characters>(`https://rickandmortyapi.com/api/character/?page=${pega}`);
  }
  
  searchCharactersByName(name: string) : Observable<Characters> {
    return this.http.get<Characters>(`https://rickandmortyapi.com/api/character/?name=${name}`);
  }
}
