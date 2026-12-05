# Casing Design - Graphical Method / تصميم الـ Casing بالطريقة البيانية

Single-page app (no server, no internet needed): collapse, burst and tension design, every design ranked from the lightest to the heaviest (ties included), navigation between designs, grade filter, graph with grades drawn by depth.

التطبيق صفحة واحدة `index.html` بتشتغل من غير إنترنت ولا سيرفر.

## 1) Run it / تشغيله
Double-click `index.html` (any modern browser).

## 2) Website on GitHub Pages / موقع على GitHub
1. Create a new repository on GitHub and upload ALL the files of this folder (keep the `.github` folder).
2. Repository **Settings > Pages > Build and deployment > Source = "GitHub Actions"**.
3. Push to the `main` branch (or Actions > "Deploy website" > Run workflow).
4. The site address appears in the workflow summary: `https://<user>.github.io/<repo>/`.
5. On a phone or in Chrome/Edge you can "Install app" from the browser menu (PWA).

## 3) Windows EXE / ملف EXE
1. In the repository open **Actions > "Build Windows EXE" > Run workflow** (or push a tag such as `v1.0.0`).
2. When it finishes, download the artifact **casing-design-windows** (portable `.exe` and installer).
3. To build on your own PC instead: install Node.js, then `npm install` and `npm run dist` (output in `dist/`).

## 4) Excel files / ملفات الإكسل
Inside `excel/`: the workbook (MULTI mode, lecture example), the AUTO workbook, and `InputLocks.bas` (optional macro).

## Notes
- All equations follow Lecture 7 (Prof. Samir Khaled). Densities are used in their own unit (ppg / lb/ft3 / SG) with no conversions.
- The casing database is embedded in `index.html` (API table, 22 sizes).
- The GitHub workflows were written following the standard GitHub Pages / electron-builder setup but could not be run from here; if a step fails, open the failing step in the Actions tab.
