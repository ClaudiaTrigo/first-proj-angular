import { Component, computed, signal } from '@angular/core';
// import { NgClass } from "@angular/common";

interface Characters {
    id: number;
    name: string;
    power: number;
}

@Component({
    templateUrl: './dragonball.html',
    // imports: [NgClass],
})
export class DragonballPageComponent {

    name = signal('');
    power = signal(0);

    characters = signal<Characters[]>([
        {id: 1, name: 'Goku', power: 9001},
        // {id: 2, name: 'Vegeta', power: 8000},
        // {id: 4, name: 'Yamcha', power: 500},
        // {id: 3, name: 'Piccolo', power: 3000},
        
    ]);

    addCharacter() {
        // validaciones
        if (!this.name() || !this.power() || this.power() <= 0){
            return;
        } 

        const newCharacter: Characters = {
            id: this.characters().length +1,
            name: this.name(),
            power: this.power(), 
        };

        this.characters.update((list) => [...list, newCharacter]);

        // Creamos una copia del array actual (...) y le agregamos el nuevo personaje al final para disparar la actualización de la Signal.

        /* this.characters().push(newCharacter); 
        
        en el array que habiamos definido previamente cargamos la informacion de los new characters que se crean con la ayuda de la const newCharacter que ehmos definido. La informacion de este esta vinculada al html con el change y el input definimos la informacion que añadimos con el button. 

        con el set, si cambiamos la pantalla y volvemos, no se almacena la informacion añadida posteriormente. */
        
        this.resetFields();
    };

    resetFields(){
        this.name.set('');
        this.power.set(0);
    };

}
