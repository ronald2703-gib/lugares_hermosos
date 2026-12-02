// Destinos de ejemplo: se muestran en la landing si todavía no hay conexión con el backend.
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const destinosFallback = [
  {
    id_destino: 1,
    nombre: 'Santorini',
    pais: 'Grecia',
    categoria: 'Playa',
    descripcion:
      'Casas blancas con cúpulas azules sobre acantilados volcánicos que miran al Egeo. Sus atardeceres en Oia son de los más fotografiados del planeta.',
    imagen_url: img('photo-1533105079780-92b9be482077'),
    calificacion: 4.9,
    mejor_epoca: 'Mayo a octubre',
    destacado: true,
  },
  {
    id_destino: 2,
    nombre: 'Kioto',
    pais: 'Japón',
    categoria: 'Cultura',
    descripcion:
      'Templos milenarios, caminos de torii rojos y barrios de geishas. Con cerezos en primavera y arces en otoño, la ciudad cambia de color con las estaciones.',
    imagen_url: img('photo-1493976040374-85c8e12f0c0e'),
    calificacion: 4.8,
    mejor_epoca: 'Marzo a mayo y octubre a noviembre',
    destacado: true,
  },
  {
    id_destino: 3,
    nombre: 'Bali',
    pais: 'Indonesia',
    categoria: 'Naturaleza',
    descripcion:
      'Terrazas de arroz, templos entre la selva y playas de arena oscura. Un rincón para desconectarse, hacer yoga y recorrer cascadas escondidas.',
    imagen_url: img('photo-1537996194471-e657df975ab4'),
    calificacion: 4.7,
    mejor_epoca: 'Abril a octubre',
    destacado: true,
  },
  {
    id_destino: 4,
    nombre: 'Cinque Terre',
    pais: 'Italia',
    categoria: 'Ciudad',
    descripcion:
      'Cinco pueblos de colores colgados sobre el mar Ligur y unidos por senderos y trenes. Perfecto para caminar, comer focaccia y mirar el mar desde las alturas.',
    imagen_url: img('photo-1516483638261-f4dbaf036963'),
    calificacion: 4.7,
    mejor_epoca: 'Abril a junio y septiembre',
    destacado: false,
  },
  {
    id_destino: 5,
    nombre: 'Maldivas',
    pais: 'Maldivas',
    categoria: 'Playa',
    descripcion:
      'Atolones de aguas turquesa, arrecifes llenos de vida y bungalós sobre el mar. El destino ideal para descansar, bucear y ver estrellas sin luces de ciudad.',
    imagen_url: img('photo-1514282401047-d79a71a590e8'),
    calificacion: 4.9,
    mejor_epoca: 'Noviembre a abril',
    destacado: true,
  },
  {
    id_destino: 6,
    nombre: 'Machu Picchu',
    pais: 'Perú',
    categoria: 'Cultura',
    descripcion:
      'Ciudadela inca a más de 2.400 metros de altura, rodeada de montañas cubiertas de niebla. Un viaje al corazón de los Andes y de una civilización fascinante.',
    imagen_url: img('photo-1526392060635-9d6019884377'),
    calificacion: 4.9,
    mejor_epoca: 'Mayo a septiembre',
    destacado: true,
  },
  {
    id_destino: 7,
    nombre: 'Banff',
    pais: 'Canadá',
    categoria: 'Montaña',
    descripcion:
      'Lagos color esmeralda, glaciares y picos nevados en las Rocosas canadienses. Ideal para senderismo, canoas al amanecer y fotografías que parecen postales.',
    imagen_url: img('photo-1501785888041-af3ef285b470'),
    calificacion: 4.8,
    mejor_epoca: 'Junio a septiembre',
    destacado: false,
  },
  {
    id_destino: 8,
    nombre: 'Islandia',
    pais: 'Islandia',
    categoria: 'Naturaleza',
    descripcion:
      'Cascadas, volcanes, glaciares y auroras boreales en una isla que parece de otro planeta. Se recorre por carretera, con paradas en playas negras y aguas termales.',
    imagen_url: img('photo-1531366936337-7c912a4589a7'),
    calificacion: 4.8,
    mejor_epoca: 'Septiembre a marzo (auroras)',
    destacado: false,
  },
];
