# Cuadrantes y farmacias

Página web para consultar, a partir de una dirección de Medellín:

- a qué flota y cuadrante pertenece (ej. Sector 3 La Mota: Cuadrante 1 sur / Cuadrante 2 norte),
- si es de otra flota (alerta),
- cuál es la farmacia Drogas La Rebaja más cercana de la flota, con enlace "Cómo llegar" en Google Maps.

## Archivos

- `index.html`: la aplicación (Leaflet + OpenStreetMap; geocodificación con Nominatim o, si se configura una clave en Ajustes, con Google Maps).
- `datos.js`: sectores y farmacias base. Al cambiar los datos, actualizar también `version` para que los navegadores tomen la nueva copia.

Límites de sectores tomados de la capa oficial de barrios del Catastro de Medellín; coordenadas de farmacias de la nomenclatura domiciliaria oficial o de Google Maps.

## Uso local

```
python -m http.server 8765
```

y abrir http://localhost:8765
