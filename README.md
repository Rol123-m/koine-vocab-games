# Koiné Vocab Games

Aplicación web para practicar el vocabulario del **Curso de Griego Koiné Elemental** del
ministerio **«Vivos para Servir»** (Prof. Rolando Y. Desdín García).

Incluye **268 palabras** del curso —cada una con su forma griega, su transliteración en
pronunciación erasmiana, su significado en español y una ilustración que ayuda a fijar el
signado en la memoria— organizadas por semanas (S1 a S10) y por una sección de ampliación
del Nuevo Testamento.

## Juegos

| Juego      | Descripción                                                                 |
| ---------- | --------------------------------------------------------------------------- |
| Flashcards | Tarjetas que giran: palabra griega e imagen ↔ significado. Marca las difíciles y repásalas aparte. |
| Quiz       | Elige el significado correcto entre cuatro opciones, con puntaje y racha.   |
| Memoria    | Encuentra cada pareja: palabra griega con su imagen.                        |
| Emparejar  | Une cada palabra griega con su significado tocando una tarjeta de cada columna. |
| Vocabulario| Explora todo el vocabulario con búsqueda y filtro por semanas.              |

El progreso (palabras aprendidas, difíciles y récords) se guarda en el navegador.

## Tecnología

- React 18 + Vite (solo frontend, sin dependencias de servidor)
- Ilustraciones flat design embebidas como WebP en base64 (sin peticiones externas)
- Publicación automática en GitHub Pages mediante GitHub Actions

## Desarrollo

```bash
npm install
npm run dev      # servidor local de desarrollo
npm run build    # compila a dist/
npm run preview  # sirve la compilación
```

## Publicación

Al hacer push a `main`, el workflow `.github/workflows/deploy.yml` compila el proyecto y lo
publica en: https://Rol123-m.github.io/koine-vocab-games/

---

© Sección Educativa del Ministerio: «Vivos para Servir»
