import { Component, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-prop',
  imports: [RouterLink],
  templateUrl: './prop.html',
  styleUrl: './prop.css',
})
export class Prop {
  private readonly url1: string = 'https://angular.io/assets/images/logos/angular/angular.png';
  private readonly url2: string =
    'https://upload.wikimedia.org/wikipedia/commons/c/cf/Angular_full_color_logo.svg';

  protected readonly titulo: WritableSignal<string> = signal('Meu Titulo');
  protected readonly imagemUrl: WritableSignal<string> = signal(this.url1);
  protected readonly botaoDesabilitado: WritableSignal<boolean> = signal(true);
  protected readonly placeHolderTexto: WritableSignal<string> = signal('Digite seu nome...');
  protected readonly progresso: WritableSignal<number> = signal(0);

  trocarImagem() {
    this.imagemUrl.set(this.imagemUrl() === this.url1 ? this.url2 : this.url1);
  }

  alternarBotao() {
    this.botaoDesabilitado.update((valor) => !valor);
  }

  mudarPlaceholder() {
    this.placeHolderTexto.set(
      this.placeHolderTexto() === 'Digite seu nome...'
        ? 'Agora digite seu email...'
        : 'Digite seu nome...',
    );
  }

  aumentar() {
    this.progresso.update((v) => Math.min(v + 10, 100));
  }

  diminuir() {
    this.progresso.update((v) => Math.max(v - 10, 0));
  }
}
