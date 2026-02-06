import { Component, Output, output, signal } from '@angular/core';
import { Characters } from '../../../interfaces/character';

@Component({
    selector: 'dragonball-character-add',
    templateUrl: './character-add.html',
})
export class CharacterAddComponent {

    name = signal('');
    power = signal(0);

    newCharacter = output<Characters>();

    addCharacter() {
        if (!this.name() || !this.power() || this.power() <= 0){
            return;
        } 

        const newCharacter: Characters = {
            id: Math.floor(Math.random()*1000), // valor aleatorio que vendría de un backend. 
            name: this.name(),
            power: this.power(), 
        };

        // this.characters.update((list) => [...list, newCharacter]);
        this.newCharacter.emit(newCharacter)
        this.resetFields();
    };

    resetFields(){
        this.name.set('');
        this.power.set(0);
    };

}
