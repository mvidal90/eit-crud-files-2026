import PromptSync from "prompt-sync"
import colors from "colors"

console.log(colors.blue("Hello NodeJS!!"))

const prompt = PromptSync()

const name = prompt(colors.underline("Como te llamas? "))

console.log(colors.bgBlue(`Hola ${name}, bienvenido a nuestra calculadora!!`))

const array = [];
const operations = ["+", "-", "*", "/", "="]

const isOperation = v => operations.includes(v)

const isNumber = n => !isNaN(parseInt(n))

let value 

do {
    if (array.length === 0 || isOperation(array[array.length - 1])) {
        do {
            value = prompt(colors.cyan("Ingrese un valor: "))
        } while (!isNumber(value));
    } else {
        do {
            //value = prompt(`Ingrese un operador (${operations.reduce( (acc, op) => `${acc} ${op}`, "") }): `)
            value = prompt(colors.cyan(`Ingrese un operador (${operations.join(" ") }): `))
        } while (!isOperation(value));
    }
    if(value !== "=") {
        array.push(value)
    }
} while (value !== "=");

const result = array.reduce((acc, v, index, array) => {
    if (isNumber(v)) {
        const operation = index - 1 < 0 ? "+" : array[index - 1]
        const number = parseInt(v)
        switch (operation) {
            case "+":
                return acc + number;
            case "-":
                return acc - number;
            case "*":
                return acc * number;
            case "/":
                return acc / number;
        
            default:
                return acc;
        }
    } else {
        return acc
    }
}, 0)

console.log(colors.rainbow("El resultado es: "), result)