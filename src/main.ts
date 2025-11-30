import * as readline from 'readline';
import Mensagens from './mensagens';
import Multiplicacao from './multiplicacao';
import Soma from './soma';
import Subtracao from './subtracao';
import Divisao from "./divisao";
import Potenciacao from "./potenciacao"; 
import Radiciacao from "./radiciacao"; 
import Bhaskara from "./bhaskara"; 

let mensagens = new Mensagens()

let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    leitor.question(`Digite os números e a operação (Ex: "2 2 Soma" ou "1 -5 6 Bhaskara"):\n`, (valor) => {
        let instrucoes = valor.split(' ')
        
        let operacao = instrucoes[instrucoes.length - 1];
        
        let numero1 = Number(instrucoes[0]);
        let numero2 = Number(instrucoes[1]);
        
        let numero3 = 0;
        if (instrucoes.length >= 4) {
             numero3 = Number(instrucoes[2]);
        }

        if (instrucoes.length == 1) {
            operacao = instrucoes[0];
        }

        console.log(`\nProcessando: ${numero1} ${numero2} ${numero3 ? numero3 + ' ' : ''}-> ${operacao}\n`)

        switch (operacao) {
            case 'Somar':
            case 'Soma':
            case 'soma':
            case '+':
                let soma = new Soma();
                console.log(`O resultado da soma é: ${soma.calcular(numero1, numero2)}\n`);
                break;

            case 'Subtrair':
            case 'Subtracao':
            case '-':
                let subtracao = new Subtracao();
                console.log(`O resultado da subtração é: ${subtracao.calcular(numero1, numero2)}\n`);
                break;

            case 'Multiplicar':
            case 'Multiplicacao':
            case '*':
            case 'x':
                let multiplicacao = new Multiplicacao();
                console.log(`O resultado da multiplicação é: ${multiplicacao.calcular(numero1, numero2)}\n`);
                break;

            case 'Dividir':
            case 'Divisao':
            case '/':
                let divisao = new Divisao();
                try {
                    console.log(`O resultado da divisão é: ${divisao.calcular(numero1, numero2)}\n`);
                } catch (e) {
                    console.log("Erro: Não é possível dividir por zero.\n");
                }
                break;

            case 'Potencia':
            case 'Potenciacao':
            case '^':
                let potencia = new Potenciacao();
                console.log(`O resultado da potência é: ${potencia.calcular(numero1, numero2)}\n`);
                break;

            case 'Raiz':
            case 'Radiciacao':
                let raiz = new Radiciacao();
                console.log(`O resultado da raiz é: ${raiz.calcular(numero1, numero2)}\n`);
                break;

            case 'Bhaskara':
            case 'bhaskara':
                let bhaskara = new Bhaskara();
                let raizes = bhaskara.calcular(numero1, numero2, numero3);
                
                if (raizes.length === 0) {
                    console.log(`Delta negativo. Não existem raízes reais.\n`);
                } else {
                    console.log(`Raízes encontradas: x1 = ${raizes[0]}, x2 = ${raizes[1]}\n`);
                }
                break;

            case 'Sair':
            case 'sair':
                console.log(`Até uma próxima, falou...`)
                break;

            default:
                console.log(`Operação "${operacao}" não entendida :(`)
                console.log(`Tente usar: Soma, Subtrair, Divisao, Multiplicar, Potencia, Raiz ou Bhaskara.`)
        }

        leitor.close();
        
        if (operacao != 'Sair' && operacao != 'sair') {
            iniciar();
        }
    });
}

mensagens.boasVindas();
iniciar();