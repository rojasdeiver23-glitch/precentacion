# Parcial Angular 19 — Presentación Personal

Aplicación mínima en Angular 19 (standalone) para cumplir con el enunciado:

- Tu **foto personal**.
- Tu **nombre completo**.
- El nombre de la asignatura: **Programación Basada en Componentes**.
- Una **pequeña biografía**.

## Cómo usar

1. **Instala Node.js (20.x o 22.x LTS)**  
   - Windows: https://nodejs.org/en (recomendado 20 LTS).
2. **Instala Angular CLI 19**  
   ```bash
   npm i -g @angular/cli@^19
   ng version
   ```
   Verifica que `Angular CLI` muestre versión 19.x.
3. **Instala dependencias**  
   En la carpeta del proyecto:
   ```bash
   npm install
   ```
4. **Ejecuta en desarrollo**  
   ```bash
   ng serve --open
   ```
   Se abrirá `http://localhost:4200/`.
5. **Edita tus datos**  
   - Coloca tu foto en `src/assets/mi-foto.jpg` (mismo nombre).
   - Abre `src/app/app.component.ts` y cambia `nombreCompleto` y `biografia`.
6. **Compila para producción (opcional)**  
   ```bash
   ng build
   ```
   Los archivos quedarán en `dist/angular19-bio/`.

## Flujo con Git y ramas

```bash
git checkout -b tu-nombre-apellido
git add .
git commit -m "Parcial: presentación personal"
git push origin tu-nombre-apellido
```

> **Nota:** Este repo es *standalone* (sin módulos) y usa `@angular-devkit/build-angular:application`.
