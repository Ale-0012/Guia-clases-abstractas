abstract class Vehiculo {
    tipo: string
    constructor(tipo: string){
        this.tipo = tipo;
    }
    abstract mover(): void;
}

class Carro extends Vehiculo {
    mover(): void {
        console.log("El carro avanza a 40 Km")
    }
}

class Moto extends Vehiculo {
    mover(): void {
        console.log("La moto se desplaza a 20 km")
    }
}

const carrito = new Carro("Honda");
carrito.mover();