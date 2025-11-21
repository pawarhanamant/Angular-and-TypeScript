import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MassageService {

  constructor() { }
  getmassage(){
    return['hii','hello','namsate']
  }
}
