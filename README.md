# TW-V1 · Página de un festival

Web promocional del festival de música ficticio «Marea Sound 2027» con cuenta atrás, cartel, programación por días y entradas.

Ejercicio de nivel fácil de Diseño de Interfaces Web hecho con **Vue.js 3** y **Tailwind CSS 4**.

## Instalación y ejecución

Requisitos: Node.js LTS y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:5173 en el navegador.

Para generar la versión de producción: `npm run build`.

## Estructura de componentes

```
src/
├── main.js
├── style.css             (solo @import "tailwindcss";)
├── App.vue
├── data/festival.js      (festival, artistas, programa, entradas y redes)
└── components/
    ├── Cabecera.vue      (pantalla completa con degradado y slot)
    ├── CuentaAtras.vue   (días, horas, minutos y segundos)
    ├── Cartel.vue        (rejilla de artistas con v-for)
    ├── Programacion.vue  (pestañas por día)
    ├── Entradas.vue      (tarjetas de precio con :class)
    └── PieDePagina.vue   (redes sociales)
```

| Componente | Recibe | Qué hace |
|---|---|---|
| `Cabecera` | festival | min-h-screen con bg-gradient-to-br; recibe la cuenta atrás por un slot. |
| `CuentaAtras` | fecha | ref + setInterval en onMounted y clearInterval en onUnmounted. |
| `Cartel` | artistas | grid-cols-2 md:grid-cols-3 lg:grid-cols-4; los cabezas de cartel ocupan 2x2 en escritorio. |
| `Programacion` | programa | Pestañas con ref y computed y animación con <Transition>. |
| `Entradas` | entradas | La recomendada se destaca con :class (degradado, anillo amarillo y escala). |
| `PieDePagina` | festival, redes | Enlaces a redes sociales. |

## Requisitos cubiertos

- Cabecera a pantalla completa con degradado, nombre y fechas.
- Cuenta atrás (días, horas, minutos, segundos).
- Cartel en rejilla generada con v-for.
- Programación por días.
- Tarjetas de entradas con la recomendada destacada.
- Pie con redes sociales.
- SFC con `<script setup>`; cuenta atrás con ref, onMounted, onUnmounted y setInterval.
- grid, gap-*, bg-gradient-to-* y utilidades responsive.
- Clases dinámicas con :class.
- Ampliaciones: pestañas para cambiar de día y animaciones (animate-pulse, transition, <Transition>).

## Recursos

- Documentación oficial de Tailwind (tailwindcss.com/docs) y de Vue.js 3 (vuejs.org/guide).
- Las imágenes son ilustraciones SVG propias guardadas en `public/img`.

## Origen del código

- El código de este proyecto lo he hecho yo con ayuda de IA y de la documentación oficial de tailwind y vue
- La IA la he usado también para que me genere los svg que uso de imagenes en la web y para rellenar datos ficticios como por ejemplo en `src/data/festival.js`.