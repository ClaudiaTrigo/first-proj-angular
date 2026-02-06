import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Characters } from '../../../interfaces/character';

@Component({
    selector: 'dragonball-character-list',
    templateUrl: './character-list.html',
})
export class CharacterListComponent {

    characters = input.required<Characters[]>();
    listName = input.required<string>();
}
