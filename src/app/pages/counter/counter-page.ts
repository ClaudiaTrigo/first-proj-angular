import { Component, signal } from '@angular/core';

@Component({
    template: `
    <h1>Hola Mundo</h1>
    <h2>Counter Page (component)</h2>
    <p>Este es un nuevo componente que estamos creando desde 0.</p>`,
    templateUrl: './counter-page.html',
    styleUrl: './counter-page.css',
    selector: 'app-counter',
    imports: [],
})

export class CounterPageComponent {

    counter = 10;
    counterSignal = signal(10); // signal es una funcion de angular core, y por esto se tiene que importar tambien, igual que Component. Se llama desde html.

    increaseBy (value: number){
    this.counter += value;
    this.counterSignal.update((current) => current + value)
    // si en un senyal poenmos set, eliminamos el valor actual para poner el nuevo, de esta manera unicamente actualizamos el valor actual. Con el metodo update, se nos pide que agreguemos una funcion.
    }

    resetCounter() {
        this.counter = 10;
        this.counterSignal.set( 5 );
    }
}
