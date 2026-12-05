# Casing Design (Windows desktop app)

Two calculators in one app: **Graphical method** and **Theoretical (API 5C2 / 5C3)**. Switch between them with the button at the top-right of each page.

## Build the .exe on GitHub (no installs on your PC)
1. Create a new GitHub repository and upload everything in this folder (keep the `.github` folder).
2. Open the **Actions** tab -> **Build Windows app** -> it runs by itself after the upload (or press **Run workflow**).
3. When it turns green, open the run and download **Casing-Design-Windows** from *Artifacts*.
   - `...-nsis.exe` = installer, `...-portable.exe` = runs without installing.

## Run on your own PC (optional)
`npm install` then `npm start`.
