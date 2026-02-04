import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
    // selector: 'app-hero', lo hacemos desde el router
    imports: [ UpperCasePipe ],
    templateUrl: './hero.html',
    styleUrl: './hero.css',
})

export class HeroPageComponent {
    name= signal("Ironman");
    age = signal(45);

    // señal computada
    heroDescription = computed(() => {
        const descrption = `${this.name()} - ${this.age()}`;
        return descrption;
    })

    /*
    Otro ejemplo de metodo computado:

    capitalizeName = computed(() => {
        const nameStyle = this.name().toUpperCase();
        return nameStyle;
    })

    Este metodo es el normal, se ejecuta siempre que se llame desde el html. El computado en cambio, cuando se ejecuta por primera vez guarda en una memoria interna el resultado y hasta que no cambie y se guarde uno nuevo, siempre te va a mostrar los datos guardados. De este modo no es necesario reejecutar y saturar el codigo. 

    getHeroDescription () {
        return `${this.name()} - ${this.age()}`;
    };
    */

    changeHero () {
        this.name.set('Spiderman');
        this.age.set(22);
    };

    resetForm() {
        this.name.set("Ironman");
        this.age.set(45)

        return `${this.name()} - ${this.age()}`;
    };

    changeAge () {
        return this.age.set(60);
    };

}
