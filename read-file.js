import fs from 'node:fs';
import util from 'node:util';
import prompt from "prompt-sync"

const promptFunc = prompt()

const filename = promptFunc("Ingrese el nombre del archivo sin la extención: ")

const fullPathName = `./file/${filename}.txt`

if (fs.existsSync(fullPathName)) {
    
    const file = fs.readFileSync(fullPathName)
    
    console.log(util.inspect(file))
    
    const content = file.toString()
    
    const parsedContent = content.split("\n")
    
    const parsedSubContent = parsedContent.map( stg => stg.split(" ") )
    
    console.log(parsedSubContent.flat())
} else {
    console.log("El archivo no existe en la carpeta 'file'.")
}