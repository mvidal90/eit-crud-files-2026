import fs from 'node:fs';
import prompt from "prompt-sync"

const promptFunc = prompt()

const filename = promptFunc("Ingrese el nombre del archivo a editar sin la extención: ")

const fullPathFile = `./file/${filename}.txt`

if (fs.existsSync(fullPathFile)) {
    const fileBuffer = fs.readFileSync(fullPathFile)
    const initialContent = fileBuffer.toString()

    console.log("Contenido inicial del archivo: ", initialContent)

    const newContent = promptFunc("Ingrese el nuevo contenido del archivo: ")
    const finalContent = `${initialContent}\n${newContent}`
    const bufferContent = new Uint8Array(Buffer.from(finalContent))

    fs.writeFile(
        fullPathFile,
        bufferContent,
        err => {
            if(err) {
                console.log("Error al escribir el archivo: ", err)
            } else {
                console.log("Archivo editado correctamente!!")
            }
        }
    )
} else {
    console.log("El archivo no existe en la carpeta 'file'.")
}
    