/* Catálogo y puntos de venta oficiales — Salgueros Bogotá. */
window.SALGUEROS = {
  whatsapp: "573113125867",
  whatsappLabel: "+57 311 312 5867",
  social: {
    instagram: "https://www.instagram.com/salgueroshojaldre/",
    facebook: "https://www.facebook.com/Salgueroshojaldre",
    tiktok: "https://www.tiktok.com/@hojaldresalgueros",
    linkedin: "https://www.linkedin.com/in/salgueros-comercial-745a3b363/"
  },
  delivery: {
    didi: "https://www.didiglobal.com/co/food"
  },

  categories: [
    { id: "pasteles",  name: "Pasteles",  blurb: "Hojaldre dorado, relleno generoso", img: "assets/img/productos/pastel-pollo.jpg" },
    { id: "pasabocas", name: "Pasabocas", blurb: "Para compartir en cualquier plan",  img: "assets/img/productos/pasabocas-pollo.jpg" },
    { id: "corazones", name: "Corazones", blurb: "El clásico crocante de siempre",     img: "assets/img/productos/corazones-tradicionales.jpg" },
    { id: "galletas",  name: "Galletas",  blurb: "Horneadas, suaves por dentro",       img: "assets/img/productos/galleta-vainilla.jpg" },
    { id: "bebidas",   name: "Bebidas",   blurb: "Café recién preparado y bebidas frías", img: "assets/img/productos/vaso.jpg" }
  ],

  products: [
    /* PASTEL DE POLLO, CARNE, HAWAIANO, PALO DE QUESO */
    { 
      id: "pastel-pollo",    
      cat: "pasteles",  
      name: "Pastel de Pollo",    
      pack: "Horneado o Congelado", 
      tag: "Favorito", 
      desc: "Pollo desmechado y jugoso envuelto en hojaldre crocante.",
      prices: [
        { label: "Horneado", val: "$6.600", unit: "und" },
        { label: "Congelado", val: "$32.120", unit: "x 10 und" }
      ]
    },
    { 
      id: "pastel-carne",   
      cat: "pasteles",  
      name: "Pastel de Carne",    
      pack: "Horneado o Congelado", 
      tag: "Favorito", 
      desc: "Carne sazonada de la casa en hojaldre de finas capas doradas.", 
      prices: [
        { label: "Horneado", val: "$6.600", unit: "und" },
        { label: "Congelado", val: "$32.120", unit: "x 10 und" }
      ]
    },
    { 
      id: "pastel-hawaiano",
      cat: "pasteles", 
      name: "Pastel Hawaiano", 
      pack: "Horneado o Congelado",
      tag: "Clásico",
      desc: "Jamón seleccionado, queso fundido y dulce piña en hojaldre bien horneado.",
      prices: [
        { label: "Horneado", val:"$6.600", unit: "und" },
        { label: "Congelado", val: "$32.120",unit: "    x 10 und" },
        
      ]
    },
    { 
      id: "palo-queso",     
      cat: "pasteles",  
      name: "Palo de Queso",     
      pack: "Horneado o Congelado", 
      tag: "Favorito",
      desc: "Abundante queso fundido dentro de un hojaldre largo y crujiente.",
      prices: [
        { label: "Horneado", val: "$6.600", unit: "und" },
        { label: "Congelado", val: "$32.120", unit: "x 10 und" }
      ]
    },

    /* PASABOCAS SALADOS */
    { 
      id: "pasabocas-pollo",           
      cat: "pasabocas", 
      name: "Pasabocas de Pollo",               
      pack: "Paquete x 5 o Caja x 90",  
      tag: "Favorito",
      desc: "Mini pasteles de pollo, la opción preferida para reuniones y eventos.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 5 und" },
        { label: "Congelado", val: "$72.600", unit: "x 90 und" }
      ]
    },
    { 
      id: "pasabocas-carne",           
      cat: "pasabocas", 
      name: "Pasabocas de Carne",               
      pack: "Paquete x 5 o Caja x 90",  
      desc: "Bocados de carne sazonada perfectos para compartir en cualquier momento.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 5 und" },
        { label: "Congelado", val: "$72.600", unit: "x 90 und" }
      ]
    },
    { 
      id: "pasabocas-palo-queso",      
      cat: "pasabocas", 
      name: "Pasabocas Palo de Queso",          
      pack: "Paquete x 5 o Caja x 90",  
      desc: "Mini palitos de queso crujientes, los primeros en terminarse.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 5 und" },
        { label: "Congelado", val: "$72.600", unit: "x 90 und" }
      ]
    },
    { 
      id: "pasabocas-hawaiano",        
      cat: "pasabocas", 
      name: "Pasabocas Hawaiano",               
      pack: "Paquete x 5 o Caja x 90",  
      desc: "Jamón, queso y piña en práctico y delicioso tamaño bocado.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 5 und" },
        { label: "Congelado", val: "$72.600", unit: "x 90 und" }
      ]
    },

    /* PASABOCAS DULCES */
    { 
      id: "pasabocas-bocadillo-queso", 
      cat: "pasabocas", 
      name: "Pasabocas de Bocadillo con Queso", 
      pack: "Paquete x 10 o Caja x 90",  
      tag: "Clásico", 
      desc: "La combinación tradicional de bocadillo veleño y queso fundido en hojaldre.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 10 und" },
        { label: "Congelado", val: "$72.600", unit: "x 180 und" }
      ]
    },
    { 
      id: "pasabocas-arequipe",        
      cat: "pasabocas", 
      name: "Pasabocas de Arequipe",            
      pack: "Paquete x 10 o Caja x 90", 
      tag: "Dulce", 
      desc: "Diez exquisitos bocados hojaldrados rellenos de dulce de leche arequipe.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 10 und" },
        { label: "Congelado", val: "$72.600", unit: "x 180 und" }
      ]
    },
    { 
      id: "pasabocas-bocadillo",       
      cat: "pasabocas", 
      name: "Pasabocas de Bocadillo",           
      pack: "Paquete x 10 o Caja x 90", 
      tag: "Dulce", 
      desc: "Diez mini hojaldres crujientes con dulce bocadillo de guayaba.",
      prices: [
        { label: "Horneado", val: "$8.400", unit: "x 10 und" },
        { label: "Congelado", val: "$72.600", unit: "x 180 und" }
      ]
    },

    /* CORAZONES */
    { 
      id: "corazones-tradicionales", 
      cat: "corazones", 
      name: "Corazones Tradicionales", 
      pack: "Paquete x 6", 
      tag: "Clásico", 
      desc: "Hojaldre finamente caramelizado, dorado, crocante y ligero.",
      prices: [
        { label: "Paquete", val: "$5.200", unit: "x 6 und" }
      ]
    },
    { 
      id: "corazones-bocadillo",     
      cat: "corazones", 
      name: "Corazones con Bocadillo", 
      pack: "Paquete x 6", 
      desc: "El corazón tradicional hojaldrado con un suave toque de bocadillo de guayaba.",
      prices: [
        { label: "Paquete", val: "$5.200", unit: "x 6 und" }
      ]
    },
    { 
      id: "corazones-canela",        
      cat: "corazones", 
      name: "Corazones con Canela",    
      pack: "Paquete x 6", 
      desc: "Seductor aroma y notas de canela en cada capa crujiente de hojaldre.",
      prices: [
        { label: "Paquete", val: "$5.200", unit: "x 6 und" }
      ]
    },
    { 
      id: "corazon",                 
      cat: "corazones", 
      name: "Corazón Grande",                 
      pack: "Unidad individual", 
      desc: "Nuestro corazón grande tradicional, ideal para acompañar con café recién hecho.",
      prices: [
        { label: "Unidad", val: "$6600", unit: "und" }
      ]
    },

    /* GALLETAS */
    { 
      id: "galleta-vainilla",   
      cat: "galletas", 
      name: "Galleta de Vainilla",   
      pack: "Unidad", 
      desc: "Suave galleta horneada con el aroma y sabor tradicional de vainilla.",
      prices: [
        { label: "Unidad", val: "$6.700", unit: "und" }
      ]
    },
    { 
      id: "galleta-red-velvet", 
      cat: "galletas", 
      name: "Galleta Red Velvet",    
      pack: "Unidad", 
      desc: "Deliciosa galleta red velvet artesanal, suave al centro y con intenso sabor.",
      prices: [
        { label: "Unidad", val: "$6.700", unit: "und" }
      ]
    },

    /* BEBIDAS CALIENTES (9 Y 12 ONZAS) */
    { 
      id: "tinto", 
      cat: "bebidas", 
      name: "Tinto Colombiano", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Café tinto clásico 100% colombiano, aromático y recién servido.",
      prices: [
        { label: "Vaso 9 oz", val: "$5.700" },
        { label: "Vaso 12 oz", val: "$6.900" }
      ]
    },
    { 
      id: "cafe", 
      cat: "bebidas", 
      name: "Café con Leche", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Café con leche suave y espumoso, el acompañante clásico de tu hojaldre.",
      prices: [
        { label: "Vaso 9 oz", val: "$6.900" },
        { label: "Vaso 12 oz", val: "$8.300" }
      ]
    },
    { 
      id: "techai", 
      cat: "bebidas", 
      name: "Té Chai", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Té chai reconfortante con selectas especias aromáticas.",
      prices: [
        { label: "Vaso 9 oz", val: "$9.200" },
        { label: "Vaso 12 oz", val: "$9.700" }
      ]
    },
    { 
      id: "capuchino", 
      cat: "bebidas", 
      name: "Capuchino", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Café espresso balanceado con cremosa leche texturizada.",
      prices: [
        { label: "Vaso 9 oz", val: "$7.600" },
        { label: "Vaso 12 oz", val: "$8.500" }
      ]
    },
    { 
      id: "mocachino", 
      cat: "bebidas", 
      name: "Mocachino", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "La perfecta combinación de café espresso, leche y chocolate caliente.",
      prices: [
        { label: "Vaso 9 oz", val: "$7.600" },
        { label: "Vaso 12 oz", val: "$8.500" }
      ]
    },
    { 
      id: "chocolate", 
      cat: "bebidas", 
      name: "Chocolate Caliente", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Tradicional chocolate colombiano espumoso, ideal para cualquier momento.",
      prices: [
        { label: "Vaso 9 oz", val: "$7.600" },
        { label: "Vaso 12 oz", val: "$8.400" }
      ]
    },
    { 
      id: "aromatica1", 
      cat: "bebidas", 
      name: "Aromática en Sobre", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Infusión aromática de hierbas naturales servida caliente.",
      prices: [
        { label: "Vaso 9 oz", val: "$5.700" },
        { label: "Vaso 12 oz", val: "$6.900" }
      ]
    },
    { 
      id: "aromatica2", 
      cat: "bebidas", 
      name: "Aromática con Panela", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Caliente", 
      desc: "Deliciosa agua de panela caliente servida con aromáticas hierbas naturales.",
      prices: [
        { label: "Vaso 9 oz", val: "$5.700" },
        { label: "Vaso 12 oz", val: "$6.900" }
      ]
    },

    /* BEBIDAS FRÍAS Y GRANIZADOS */
    { 
      id: "granizado1", 
      cat: "bebidas", 
      name: "Granizado de Café", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Frío", 
      desc: "Granizado refrescante con auténtico café colombiano batido con hielo.",
      prices: [
        { label: "Vaso 9 oz", val: "$8.500" },
        { label: "Vaso 12 oz", val: "$10.500" }
      ]
    },
    { 
      id: "granizado2", 
      cat: "bebidas", 
      name: "Granizado de Frutas", 
      pack: "Vaso 9 y 12 onzas", 
      tag: "Frío", 
      desc: "Granizado frío y refrescante en variados sabores frutales.",
      prices: [
        { label: "Vaso 9 oz", val: "$8.500" },
        { label: "Vaso 12 oz", val: "$10.500" }
      ]
    },
    { 
      id: "kumis", 
      cat: "bebidas", 
      name: "Kumis", 
      pack: "Tarro personal", 
      tag: "Frío", 
      desc: "Kumis tradicional fresco, cremoso y delicioso.",
      prices: [
        { label: "Precio", val: "$5.900", unit: "tarro" }
      ]
    },
    { 
      id: "fresa", 
      cat: "bebidas", 
      name: "Yogur de Fresa", 
      pack: "Tarro personal", 
      tag: "Frío", 
      desc: "Yogur cremoso con delicioso sabor natural a fresa.",
      prices: [
        { label: "Precio", val: "$5.900", unit: "tarro" }
      ]
    },
    { 
      id: "melocoton", 
      cat: "bebidas", 
      name: "Yogur de Melocotón", 
      pack: "Tarro personal", 
      tag: "Frío", 
      desc: "Yogur cremoso con refrescante sabor a melocotón.",
      prices: [
        { label: "Precio", val: "$5.900", unit: "tarro" }
      ]
    },
    { 
      id: "agua", 
      cat: "bebidas", 
      name: "Agua Mineral", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "Agua pura y refrescante sin gas.",
      prices: [
        { label: "Precio", val: "$4.500", unit: "botella" }
      ]
    },
    { 
      id: "acqua", 
      cat: "bebidas", 
      name: "Acqua", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "Agua mineral Acqua purificada y refrescante.",
      prices: [
        { label: "Precio", val: "$5.300", unit: "botella" }
      ]
    },
    { 
      id: "hatsu", 
      cat: "bebidas", 
      name: "Té Hatsu", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "Té Hatsu embotellado en variedad de sabores refrescantes.",
      prices: [
        { label: "Precio", val: "$6.800", unit: "botella" }
      ]
    },
    { 
      id: "colombiana", 
      cat: "bebidas", 
      name: "Colombiana", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "La tradicional gaseosa colombiana, refrescante y bien fría.",
      prices: [
        { label: "Precio", val: "$5.300", unit: "botella" }
      ]
    },
    { 
      id: "tropical", 
      cat: "bebidas", 
      name: "Jugo Hit Tropical", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "Jugo Hit de frutas tropicales refrescante.",
      prices: [
        { label: "Precio", val: "$5.300", unit: "botella" }
      ]
    },
    { 
      id: "mango", 
      cat: "bebidas", 
      name: "Jugo Hit Mango", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "Jugo Hit con el dulce y refrescante sabor del mango.",
      prices: [
        { label: "Precio", val: "$5.300", unit: "botella" }
      ]
    },
    { 
      id: "fuze", 
      cat: "bebidas", 
      name: "MR. Tea", 
      pack: "Botella personal", 
      tag: "Frío", 
      desc: "Té helado Fuze Tea con sabor a limón, ideal para acompañar tus pasabocas.",
      prices: [
        { label: "Precio", val: "$5.300", unit: "botella" }
      ]
    }
  ],

  /* Direcciones de puntos de venta en Bogotá */
  stores: [
    { id: "colseguros",     name: "Colseguros",          zone: "Centro",    address: "Carrera 10 No. 17-72",       lat: 4.6041, lng: -74.0725, img: "colseguros" },
    { id: "exito-country",  name: "Éxito Country",       zone: "Norte",     address: "Calle 134 No. 9",            lat: 4.7126, lng: -74.0326, img: "exito-country" },
    { id: "mazuren",        name: "Mazurén",             zone: "Norte",     address: "Carrera 46 No. 150-46",      lat: 4.7330, lng: -74.0532, img: "mazuren" },
    { id: "bulevar",        name: "Bulevar Niza",        zone: "Norte",     address: "Carrera 58 No. 127-59",      lat: 4.7107, lng: -74.0720, img: "bulevar" },
    { id: "plaza-central",  name: "Plaza Central",       zone: "Occidente", address: "Carrera 65 No. 11-50",       lat: 4.6339, lng: -74.1162, img: "plaza-central-1", note: "2 puntos dentro del centro comercial" },
    { id: "portal-80",      name: "C.C. Portal 80",      zone: "Occidente", address: "Transversal 100A No. 80A-20", lat: 4.7102, lng: -74.1118, img: "portal-80" },
    { id: "cafam-floresta", name: "C.C. Cafam Floresta", zone: "Occidente", address: "Avenida Carrera 68 No. 90-88", lat: 4.6865, lng: -74.0789, img: "cafam-floresta-3" },
    { id: "driver-plaza",   name: "CC Diverplaza",       zone: "Occidente", address: "Transversal 99 # 70A - 89",    lat: 4.6975, lng: -74.1190, img: "images" },
    { id: "bazzar",         name: "Bazzar Alsacia",      zone: "Occidente", address: "Calle 12B # 71D - 61, Local 1-04", lat: 4.6402, lng: -74.1374, img: "driver" }
  ]
};
