"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehiculo {
    constructor(tipo) {
        this.tipo = tipo;
    }
}
class Carro extends Vehiculo {
    mover() {
        console.log("El carro avanza a 40 Km");
    }
}
class Moto extends Vehiculo {
    mover() {
        console.log("La moto se desplaza a 20 km");
    }
}
const carrito = new Carro("Honda");
carrito.mover();
//# sourceMappingURL=Ej2.js.map