const destinosData = [
  // Lima (5)
  { id: 1, region: "lima", title: "Lima - Miraflores", imageUrl: "https://m.ahstatic.com/is/image/accorhotels/miraflores-que-hacer-y-ver-en-peru-2024-1:16by9?fmt=webp&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1&wid=1459&hei=820&qlt=80", description: "Lima moderna con vista al mar en Miraflores.", link: "/destinos/lima" },
  { id: 2, region: "lima", title: "Lima - Barranco", imageUrl: "https://www.peru.travel/Contenido/Noticia/Imagen/es/1420/1.0/Principal/barranco-timeout.jpg", description: "Barranco bohemio y artístico.", link: "/destinos/lima" },
  { id: 3, region: "lima", title: "Lima - Centro Histórico", imageUrl: "https://freewalkingtoursperu.com/wp-content/uploads/2020/06/centro-historico-lima-que-hacer6.jpg", description: "Arquitectura colonial y plazas.", link: "/destinos/lima" },
  { id: 4, region: "lima", title: "Lima - San Isidro", imageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7-xsruLO7aOz-3VxPTf0nSGeDC6AiVefUDzLAggOeWWaJttBmdYnWQDck0VT1YkDC60w_zcLv4Fe2vBwAtcA663ll_aW2tkoXMG5nqiBZyZn4XfB7kHV4WC5b_4f_MxX0YK788aUr7HE/s1600/Lima-distrito-financiero.jpg", description: "Distrito financiero y parques.", link: "/destinos/lima" },
  { id: 5, region: "lima", title: "Lima - Costa Verde", imageUrl: "https://www.limatourperu.com/wp-content/uploads/city-tour-miraflores-costa-verde.jpg", description: "Playas y acantilados de la Costa Verde.", link: "/destinos/lima" },

  // Piura (2)
  { id: 6, region: "piura", title: "Piura - Máncora", imageUrl: "https://www.cuscotoursperu.com/wp-content/uploads/tour-mancora-5.webp", description: "Sol y mar todo el año en Máncora.", link: "/destinos/piura" },
  { id: 7, region: "piura", title: "Piura - Vichayito", imageUrl: "https://elcomercio.pe/resizer/l3PEpYauS6b2OfL_6ylNfq1EYnk=/980x520/smart/filters:format(jpeg):quality(75)/arc-anglerfish-arc2-prod-elcomercio.s3.amazonaws.com/public/72AW3MYD3JHD7BUYQA5WPXKQIE.jpg", description: "Playa tranquila para relajarse.", link: "/destinos/piura" },

  // Tacna (1)
  { id: 8, region: "tacna", title: "Tacna", imageUrl: "https://peru.info/archivos/publicacion/178-imagen-930171942022.jpg", description: "Ciudad del sur con historia y comercio.", link: "/destinos/tacna" },

  // Paracas (1)
  { id: 9, region: "paracas", title: "Paracas", imageUrl: "https://brookebeyond.com/wp-content/uploads/2019/02/BF2431C5-01D3-4B2A-9C76-9B7B2E2BD606.jpeg", description: "Reserva Nacional y excursiones a Islas Ballestas.", link: "/destinos/paracas" },

  // Ica (1)
  { id: 10, region: "ica", title: "Ica - Huacachina", imageUrl: "https://www.peru.travel/Contenido/Destino/Imagen/es/5/1.2/Principal/SouthAmericaPeru2017_1010_180704-5912_AGP_HDR-_2_-_1_.home%20_7_.jpg", description: "Oasis en el desierto y sandboard.", link: "/destinos/ica" },

  // Cusco (5)
  { id: 11, region: "cusco", title: "Cusco - Centro Histórico", imageUrl: "https://www.peru.travel/Contenido/Atractivo/Imagen/es/13/1.2/Principal/centro-historico-cusco.jpg", description: "Capital del Imperio Inca.", link: "/destinos/cusco" },
  { id: 12, region: "cusco", title: "Cusco - San Blas", imageUrl: "https://andinoperu.b-cdn.net/wp-content/uploads/2023/06/barrio-tradicional-san-blas-cusco-andino-peru-tours.jpg", description: "Barrio artístico con vistas.", link: "/destinos/cusco" },
  { id: 13, region: "cusco", title: "Cusco - Sacsayhuamán", imageUrl: "https://cuscoperu.b-cdn.net/wp-content/uploads/2024/04/Portada-Sacsayhuaman.jpg.webp", description: "Fortaleza inca y paisajes.", link: "/destinos/cusco" },
  { id: 14, region: "cusco", title: "Cusco - San Pedro", imageUrl: "https://a.travel-assets.com/findyours-php/viewfinder/images/res70/66000/66597-Cusco.jpg", description: "Mercado y gastronomía local.", link: "/destinos/cusco" },
  { id: 15, region: "cusco", title: "Cusco - Coricancha", imageUrl: "https://cuscoperu.b-cdn.net/wp-content/uploads/2024/06/Qoricancha-pc.jpg", description: "Templo del Sol.", link: "/destinos/cusco" },

  // Arequipa (3)
  { id: 16, region: "arequipa", title: "Arequipa - Centro", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Catedral_Arequipa%2C_Peru.jpg/330px-Catedral_Arequipa%2C_Peru.jpg", description: "Ciudad blanca, convento de Santa Catalina.", link: "/destinos/arequipa" },
  { id: 17, region: "arequipa", title: "Arequipa - Yanahuara", imageUrl: "https://www.peru.travel/Contenido/Atractivo/Imagen/es/42/1.1/Principal/mirador-yanahuara.jpg", description: "Miradores y sillar.", link: "/destinos/arequipa" },
  { id: 18, region: "arequipa", title: "Arequipa - Colca", imageUrl: "https://www.peru.travel/Contenido/Experiencia/Imagen/es/67/1.1/Visita%20al%20canon%20del%20colca.jpg", description: "Cañón del Colca y cóndores.", link: "/destinos/arequipa" },

  // Machu Picchu (1)
  { id: 19, region: "machu-picchu", title: "Machu Picchu", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Machu_Picchu%2C_Peru_%282018%29.jpg/500px-Machu_Picchu%2C_Peru_%282018%29.jpg", description: "La ciudad inca en la cima de la montaña.", link: "/destinos/machu-picchu" },

  // Valle Sagrado (1)
  { id: 20, region: "valle-sagrado", title: "Valle Sagrado", imageUrl: "https://peru.info/archivos/publicacion/56-imagen-1531121372018.jpg", description: "Pueblos andinos y arqueología.", link: "/destinos/valle-sagrado" },

  // Puno (2)
  { id: 21, region: "puno", title: "Puno - Lago Titicaca", imageUrl: "https://www.peru.travel/Contenido/Atractivo/Imagen/es/32/1.1/Principal/comunidad-andina-en-el-lago-titicaca.jpg", description: "Islas flotantes de los Uros.", link: "/destinos/puno" },
  { id: 22, region: "puno", title: "Puno - Chucuito", imageUrl: "https://lbcdn.airpaz.com/cdn-cgi/image/w=530,h=390,f=webp/hotelimages/3155394/atojja-chucuito-7ced13c83b54157698edd5381c11827b.jpg", description: "Historia y vista al lago.", link: "/destinos/puno" },

  // Nuevos destinos (5)
  { id: 23, region: "amazonas", title: "Amazonas", imageUrl: "https://www.atrapalo.pe/hoteles/picture/l/2487/9/4/644606907.jpg", description: "Selva alta y naturaleza.", link: "/destinos/amazonas" },
  { id: 24, region: "ayacucho", title: "Ayacucho", imageUrl: "https://www.crehotel.pe/wp-content/uploads/2022/02/Foto-DM-Ayacucho-2.jpg", description: "Arte popular y Semana Santa.", link: "/destinos/ayacucho" },
  { id: 25, region: "cajamarca", title: "Cajamarca", imageUrl: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384098016.jpg?k=e5f0ff0d2caf096af611b3fda4e9d00f7468099902d84595167f060289647e0f&o=", description: "Baños del Inca y campos verdes.", link: "/destinos/cajamarca" },
  { id: 26, region: "chiclayo", title: "Chiclayo", imageUrl: "https://antipode-peru.com/Que-Voir/chiclayo-v1-1200-800.jpeg", description: "Señor de Sipán y gastronomía norteña.", link: "/destinos/chiclayo" },
  { id: 27, region: "trujillo", title: "Trujillo", imageUrl: "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen:60,f_auto,h_534,q_40,w_800/hotelier-images/cb/06/b8bbb6df35c1d61a5d81db864584c05b82845005ab01af53c008e3434974.jpeg", description: "Chan Chan y marinera.", link: "/destinos/trujillo" }
];

export default destinosData;


