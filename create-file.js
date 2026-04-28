import fs from "node:fs"
import prompt from "prompt-sync"

const promptFunc = prompt()

const filename = promptFunc("Ingrese el nombre del archivo: ")

const content = promptFunc("Ingrese el contenido del archivo: ")

const filePath = `./file/${filename}`

const bufferContent = new Uint8Array(Buffer.from(content))

fs.writeFile(
    filePath,
    bufferContent,
    err => {
        if(err) {
            console.log("Error al escribir el archivo: ", err)
        } else {
            console.log("Archivo creado correctamente!!")
        }
    }
)