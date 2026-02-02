import { Component, signal } from '@angular/core';

@Component({
    // selector: 'app-hero', lo hacemos desde el router
    imports: [],
    templateUrl: './hero.html',
    styleUrl: './hero.css',
})

export class Hero {
    name= signal("Ironman");
    age = signal(45);


    getHeroDescription () {
        return `${this.name()} - ${this.age()}`;
    };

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
