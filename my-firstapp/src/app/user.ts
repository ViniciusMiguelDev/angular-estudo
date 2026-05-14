import { signal, WritableSignal } from "@angular/core";

export class User {
  readonly _username: WritableSignal<string> = signal("vimas");

  get username():string {
    return this._username();
  }

  set username(value: string) {
    this._username.set(value);
  }
}
