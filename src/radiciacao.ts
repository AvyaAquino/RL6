import Calculo from "./calculo";

export default class Radiciacao extends Calculo {
    public calcular(numero1: number, numero2: number): number {
        if (numero2 === 0) return 1; 
        return Math.pow(numero1, 1 / numero2);
    }
}