# Catálogo de componentes · CCH Sur

Mesa para ver, probar y leer los componentes del portal. Hay dos zonas: existentes (los que ya están en cch-sur-portal) y en desarrollo.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación queda en http://localhost:5173.

Publicar un componente en existentes lo guarda en este navegador. Exportar diccionario descarga un JSON. Para dejar el cambio en el código, copia `lane` dentro de `app/catalog/dictionary.ts` o del lote en `app/catalog/extra/`.

Las 500 referencias de desarrollo están en `app/catalog/extra/` (`a.ts` a `e.ts`). Se ven en la zona En desarrollo con el mismo visor.

La lista se abre por sección: Sitio, Trámites, Aula, Tutoría, Comunicación, Biblioteca y vida, Interfaz. La clasificación vive en `app/catalog/sections.ts`. La búsqueda recorre todas las secciones.

## Comprobaciones

```bash
npm test
npm run typecheck
```
