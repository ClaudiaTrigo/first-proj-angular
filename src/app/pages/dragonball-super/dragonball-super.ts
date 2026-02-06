import { Component, inject  } from '@angular/core';
import {  CharacterListComponent } from "../../components/dragonball/character-list/character-list";
import { CharacterAddComponent } from '../../components/dragonball/character-add/character-add';
import { Characters } from '../../interfaces/character';
import { DragonballService } from '../../services/dragonball.service';


@Component({
    templateUrl: './dragonball-super.html',
    selector: 'dragonball-super',
    imports: [CharacterListComponent, CharacterAddComponent],
})
export class DragonballSuperPageComponent {
    // importaremos la instancia del servicio

    public dragonballService = inject(DragonballService);
    
    /*
    constructor (
        public  dragonballService: DragonballService,
    ) {}
    */

}
