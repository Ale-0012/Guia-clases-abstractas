import {parse} from "node: patch";

abstract class Figura{

    abstract area(a: string, b:string): void


    //abstract perimetro(): void
}

class Rectangulo extends Figura{
    area(base: string, altura: string): void {
        const are= parseFloat(base) * parseFloat(altura)
        console.log(are)
    }
}

class Circulo extends Figura{
    area(pi: string, r:string): void {
        const area = parseFloat(pi)* (parseFloat(r))
        console.log(area)
    }
}

class Cuadrado extends Figura{

    area(l: string): void {
       const area = parseFloat(l) * parseFloat(l)
       console.log(area)
    }
}


const rect = new Rectangulo();
const circ = new Circulo();
const cuadra = new Cuadrado();


