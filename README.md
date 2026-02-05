# 🚀 Node Modules Cleaner & Space Saver

Una herramienta interactiva construida en **Node.js** para desarrolladores que necesitan recuperar espacio en disco eliminando carpetas `node_modules` de forma inteligente y recursiva.

---

## 💡 ¿Por qué usar este script?

Como desarrolladores, acumulamos decenas de proyectos. Cada carpeta `node_modules` puede pesar cientos de MB. Este script te ayuda a:
* **Escanear profundamente:** Encuentra carpetas incluso en proyectos con subcarpetas (como monorepos o estructuras Front/Back).
* **Calcular el ahorro:** Antes de borrar, te dice exactamente cuántos **GB** vas a recuperar.
* **Borrado selectivo:** Tú decides si borras todo o conservas los proyectos en los que estás trabajando actualmente.

## 🛠️ Instalación y Uso

1.  **Clona el repositorio** o descarga el archivo `clean-modules.js`.
2.  **Configura tu ruta:** Abre el archivo y edita la constante `GITHUB_PATH` con la ruta de tu carpeta de proyectos:
    ```javascript
    const GITHUB_PATH = '/Users/tu-usuario/Documents/GitHub';
    ```
3.  **Ejecuta el script:**
    ```bash
    node clean-modules.js
    ```

## ⚡ Pro Tip: Crea un Alias en macOS

Para ejecutarlo desde cualquier lugar de tu terminal (como yo lo hago), añade un alias a tu archivo `.zshrc` o `.bashrc`:

1. Abre tu configuración: `nano ~/.zshrc`
2. Añade esta línea: 
   `alias limpiar-github='node /ruta/a/tu/script/clean-modules.js'`
3. Recarga: `source ~/.zshrc`

Ahora solo escribe `limpiar-github` y ¡adiós a la basura digital!

## 📊 Resultados Reales
En mi última limpieza, logré recuperar **más de 11 GB** de espacio en mi MacBook con solo un par de clics.

---
Desarrollado con fines de productividad por **Jorge Quintero** de **Q-DEV SOLUTIONS**.