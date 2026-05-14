import { Component, signal, Signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IUser } from '../../interfaces/i-user';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  protected readonly users: WritableSignal<IUser[]> = signal([
    {id: 1, nome: "vinicius"},
    {id: 2, nome: "miguel"},
    {id: 3, nome: "ferreira"},
  ]);
}
