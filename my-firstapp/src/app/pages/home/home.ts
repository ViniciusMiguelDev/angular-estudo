import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { User } from '../../user';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly user = new User();

  protected readonly city: WritableSignal<string> = signal('San Fracisco');
  protected readonly result: WritableSignal<string> = signal('');
  protected readonly nome: WritableSignal<string> = signal('');
  protected readonly value: WritableSignal<number> = signal(0);

  protected readonly isPar: Signal<boolean> = computed(() => this.value() % 2 === 0);


  userUpper() {
    this.user.username = this.user.username.toLocaleUpperCase();
  }

  userLower() {
    this.user.username = this.user.username.toLowerCase();
  }

  decrement() {
    this.value.update((v) => v - 1);
  }

  increment() {
    this.value.update((v) => v + 1);
  }

  get username(): string {
    return this.user.username;
  }

  set username(value: string) {
    this.user.username = value;
  }
}
