# UbiYA

UbiYA es una aplicación móvil que ayuda a las personas a moverse en ciudades y municipios usando el transporte público: permite consultar rutas, encontrar paraderos cercanos, ver recorridos en mapas interactivos con geolocalización y recibir avisos sobre cambios en las rutas.

Este repositorio tiene el **documento de análisis de requerimientos** del proyecto, que hicimos en grupo en el Tecnólogo en Análisis y Desarrollo de Software (ADSO) del SENA.

## Contenido del documento
- Justificación, objetivos, alcance y limitaciones
- Marco teórico: metodologías de desarrollo y arquitecturas de software
- Antecedentes (Google Maps, Moovit) y en qué se diferencia UbiYA
- Planteamiento del problema y necesidad
- Diagramas: mapa mental, jerárquico, de dependencia y de contexto (DFD de primer y segundo nivel)
- 32 requerimientos funcionales y requerimientos no funcionales
- Modelo conceptual, diagrama de clases y casos de uso
- Diagramas de estados, de actividades y de secuencias

## Módulos del sistema
- Gestión de empresas
- Rutas y estado operativo
- Mensajería y reportes
- Usuarios y administración
- Geolocalización
- Mapas interactivos

## Archivos
| Archivo | Descripción |
|---|---|
| [`docs/UbiYA_Archivo_Final_v5.docx`](docs/UbiYA_Archivo_Final_v5.docx) | Documento de análisis de requerimientos, versión 2.0 |
| [`app/`](app/) | Código de la aplicación móvil (React Native con Expo y TypeScript) |

## Cómo ejecutar la app
Necesitas [Node.js](https://nodejs.org/) (versión LTS) y la app **Expo Go** en tu celular (Android o iOS).

```bash
cd app
npm install
npx expo start
```

- **En el celular:** escanea el código QR que aparece en la terminal con Expo Go (en Android desde la app, en iOS con la cámara). El celular y el computador deben estar en la misma red Wi-Fi.
- **En el navegador:** presiona `w` en la terminal, o ejecuta `npm run web`.

Librerías principales: `expo-location` (geolocalización) y `react-native-maps` (mapas interactivos).

## Autor
Proyecto en grupo. Los integrantes del equipo aparecen en la portada del documento.

Yeferson Chávez — GitHub: jchavez21
