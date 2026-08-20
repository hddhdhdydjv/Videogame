# Pía — Portfolio editorial

Portfolio editorial monocromático para Pía (diseño de marca & producto digital),
inspirado en el lenguaje visual de agencias tipo Obys: tipografía enorme,
grillas simples, blanco/negro/gris puro y micro-interacciones cuidadas.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** con el theme/tokens de **Untitled UI** (`untitledui` CLI),
  remapeado a una paleta monocromática (el color "brand" apunta a una escala
  de grises neutra, sin tinte)
- **Framer Motion** para scroll-reveals, parallax y el panel de imagen que
  sigue al cursor en la lista de proyectos
- **Lenis** para smooth scroll
- Tipografía: **Bebas Neue** (display, títulos enormes) + **Inter** (texto)
- Imágenes: placeholders de [Lorem Picsum](https://picsum.photos) en escala
  de grises (`?grayscale`), pensados para reemplazarse por piezas reales de
  cada proyecto

## Detalles / animaciones

- Cursor custom (`mix-blend-difference`) que crece sobre links y botones
- Barra de progreso de scroll fija arriba
- Orbes difuminados en escala de grises con drift + parallax en el hero
- Marquee infinito con las disciplinas de Pía
- Lista de "Trabajo" al estilo Obys: la imagen del proyecto aparece flotando
  y siguiendo al cursor al pasar por encima de cada fila
- Parallax en el bloque de mockups (branding / UI / editorial)
- Reloj en vivo (hora de Buenos Aires) en el footer
- Menú mobile a pantalla completa

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build / Deploy

```bash
npm run build
```

Pensado para desplegarse en [Vercel](https://vercel.com) sin configuración
adicional (`next build` estándar, sin variables de entorno requeridas).

## Contenido pendiente de reemplazar

Todo el copy, los proyectos (`src/lib/projects.ts`) y las imágenes son
contenido de relleno para poder ver el diseño terminado. Antes de publicar:

- Cambiar textos, proyectos y datos de contacto por los reales de Pía
- Reemplazar las imágenes de Picsum por fotografía/mockups propios
- Actualizar los links de redes en el footer (`src/components/footer.tsx`)
