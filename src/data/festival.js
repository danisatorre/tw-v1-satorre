export const festival = {
  nombre: 'Marea Sound',
  edicion: '2027',
  lugar: 'Playa de la Malvarrosa, Valencia',
  fechaInicio: '2027-07-15T18:00:00',
  fechasTexto: '15, 16 y 17 de julio de 2027',
}

export const artistas = [
  { id: 1, nombre: 'Luna Roja', genero: 'Indie pop', imagen: '/img/artista1.svg', cabeza: true },
  { id: 2, nombre: 'Los Satélites', genero: 'Rock', imagen: '/img/artista2.svg', cabeza: true },
  { id: 3, nombre: 'Marea', genero: 'Electrónica', imagen: '/img/artista3.svg', cabeza: false },
  { id: 4, nombre: 'DJ Nébula', genero: 'Techno', imagen: '/img/artista4.svg', cabeza: false },
  { id: 5, nombre: 'Cometa Azul', genero: 'Pop', imagen: '/img/artista5.svg', cabeza: false },
  { id: 6, nombre: 'La Brecha', genero: 'Punk', imagen: '/img/artista6.svg', cabeza: false },
  { id: 7, nombre: 'Sintonía', genero: 'Funk', imagen: '/img/artista7.svg', cabeza: false },
  { id: 8, nombre: 'Neón Club', genero: 'Synthwave', imagen: '/img/artista8.svg', cabeza: false },
]

export const programa = [
  {
    id: 'jueves',
    dia: 'Jueves 15',
    actuaciones: [
      { hora: '19:00', artista: 'Sintonía', escenario: 'Escenario Arena' },
      { hora: '21:00', artista: 'Cometa Azul', escenario: 'Escenario Mar' },
      { hora: '23:30', artista: 'Luna Roja', escenario: 'Escenario Mar' },
    ],
  },
  {
    id: 'viernes',
    dia: 'Viernes 16',
    actuaciones: [
      { hora: '19:30', artista: 'La Brecha', escenario: 'Escenario Arena' },
      { hora: '22:00', artista: 'Los Satélites', escenario: 'Escenario Mar' },
      { hora: '01:00', artista: 'DJ Nébula', escenario: 'Carpa Nocturna' },
    ],
  },
  {
    id: 'sabado',
    dia: 'Sábado 17',
    actuaciones: [
      { hora: '20:00', artista: 'Neón Club', escenario: 'Escenario Arena' },
      { hora: '22:30', artista: 'Marea', escenario: 'Escenario Mar' },
      { hora: '01:30', artista: 'DJ Nébula', escenario: 'Carpa Nocturna' },
    ],
  },
]

export const entradas = [
  { id: 'dia', nombre: 'Entrada de día', precio: 45, ventajas: ['Acceso un día a elegir', 'Zona de food trucks', 'Consigna gratuita'], recomendada: false },
  { id: 'general', nombre: 'Abono general', precio: 99, ventajas: ['Acceso los 3 días', 'Zona de food trucks', 'Consigna gratuita', 'Pulsera cashless'], recomendada: true },
  { id: 'vip', nombre: 'Abono VIP', precio: 189, ventajas: ['Acceso los 3 días', 'Zona VIP con vistas', 'Barra y aseos exclusivos', 'Merchandising oficial'], recomendada: false },
]

export const redes = [
  { nombre: 'Instagram', url: 'https://instagram.com', inicial: 'IG' },
  { nombre: 'TikTok', url: 'https://tiktok.com', inicial: 'TT' },
  { nombre: 'X', url: 'https://x.com', inicial: 'X' },
  { nombre: 'YouTube', url: 'https://youtube.com', inicial: 'YT' },
]
