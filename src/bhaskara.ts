export default class Bhaskara {
    public calcular(a: number, b: number, c: number): number[] {
        let delta = (b * b) - (4 * a * c);
        
        if (delta < 0) {
            return [];
        }
        
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        
        return [x1, x2];
    }
}