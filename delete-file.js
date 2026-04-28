import fs from 'node:fs';
import PromptSync from "prompt-sync";

const prompt = PromptSync()

const filename = prompt("Ingrese el nombre del archivo a eliminar sin la extención: ")

const fullPathFile = `./file/${filename}.txt`

if (fs.existsSync(fullPathFile)) {
    fs.rm(fullPathFile, err => {
        if(err) {
            console.log("Error al eliminar el archivo: ", err)
        } else {
            console.log("Archivo eliminado correctamente!!")
        }
    })
} else {
    console.log("El archivo no existe en la carpeta 'file'.")
}