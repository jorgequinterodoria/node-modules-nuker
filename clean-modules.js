const fs = require('fs');
const path = require('path');
const readline = require('readline');

// CONFIGURACIÓN: Ajusta la ruta a tu carpeta de GitHub
const GITHUB_PATH = '/Users/jorgequintero/Documents/GitHub'; 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función para calcular el tamaño de una carpeta
function getFolderSize(dirPath) {
    let size = 0;
    const files = fs.readdirSync(dirPath);

    for (const file of files) {
        const filePath = path.join(dirPath, file);
        try {
            const stat = fs.lstatSync(filePath);
            if (stat.isDirectory()) {
                size += getFolderSize(filePath);
            } else {
                size += stat.size;
            }
        } catch (e) { /* Ignorar errores de acceso */ }
    }
    return size;
}

// Formatear bytes a MB o GB
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function findNodeModules(dir, results = []) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        try {
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
                if (file === 'node_modules') {
                    process.stdout.write(`\rBuscando... Encontrada: ${results.length + 1}`);
                    results.push(fullPath);
                } else {
                    findNodeModules(fullPath, results);
                }
            }
        } catch (e) {}
    }
    return results;
}

console.log(`\x1b[36m%s\x1b[0m`, `--- Analizando carpeta: ${GITHUB_PATH} ---`);

const modulesFound = findNodeModules(GITHUB_PATH);
process.stdout.write(`\n`);

if (modulesFound.length === 0) {
    console.log("No se encontraron carpetas node_modules.");
    process.exit();
}

console.log(`\nCalculando tamaños (esto puede tardar un poco)...`);
const folderData = modulesFound.map(folder => {
    const size = getFolderSize(folder);
    return { path: folder, size: size };
});

const totalPotentialSavings = folderData.reduce((acc, curr) => acc + curr.size, 0);

console.log(`\x1b[32m%s\x1b[0m`, `\nSe encontraron ${folderData.length} carpetas. Ahorro total posible: ${formatBytes(totalPotentialSavings)}\n`);

folderData.forEach((item, index) => {
    console.log(`[${index}] ${formatBytes(item.size).padEnd(10)} -> ${item.path}`);
});

console.log("\nOpciones:");
console.log("A: Eliminar TODAS");
console.log("N: No eliminar nada y salir");
console.log("Ejemplo: 0, 2, 5 (para borrar específicas)");

rl.question('\n¿Qué deseas hacer? ', (answer) => {
    const choice = answer.toUpperCase();

    if (choice === 'N') {
        console.log("Operación cancelada.");
        rl.close();
    } else if (choice === 'A') {
        deleteFolders(folderData);
    } else {
        const indices = choice.split(',').map(i => parseInt(i.trim())).filter(i => !isNaN(i) && folderData[i]);
        if (indices.length > 0) {
            const toDelete = indices.map(i => folderData[i]);
            deleteFolders(toDelete);
        } else {
            console.log("Opción no válida.");
            rl.close();
        }
    }
});

function deleteFolders(folders) {
    const saved = folders.reduce((acc, curr) => acc + curr.size, 0);
    console.log(`\x1b[33m%s\x1b[0m`, `\nEliminando...`);
    
    folders.forEach(item => {
        try {
            fs.rmSync(item.path, { recursive: true, force: true });
            console.log(`✅ Borrada: ${item.path}`);
        } catch (err) {
            console.error(`❌ Error en ${item.path}: ${err.message}`);
        }
    });

    console.log(`\n\x1b[32m%s\x1b[0m`, `--- ¡Listo! Has recuperado ${formatBytes(saved)} de espacio ---`);
    rl.close();
}