import { Component } from '@angular/core';

@Component({
  selector: 'app-primeiro-componente',
  imports: [],
  templateUrl: './primeiro-componente.html',
  styleUrl: './primeiro-componente.css'
})
export class PrimeiroComponente {

  nome: string = "Ednaldo";

  media: number = 8;

  pessoa = {
    nome: 'Ed',
    idade: 41
  }
  
  mensagem(): string {
    return 'Olá Mundo';
  }

}
