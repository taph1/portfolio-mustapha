// The project list lives here, so the site needs no database.
// To add a project: copy a block, change the text, and put a picture in public/projects/.
const projects = [
  {
    id: 'product-catalog',
    title: 'Product Catalog',
    image: '/projects/product-catalog.webp',
    tech: ['Java', 'Spring Boot', 'JWT', 'JUnit', 'Docker'],
    demo: 'https://product-catalog-api-m1cf.onrender.com',
    repo: 'https://github.com/taph1/product-catalog-api',
    description: {
      es: 'Catálogo de productos con API REST y página web: búsqueda, filtros, inicio de sesión con JWT y un panel donde solo el administrador puede cambiar los productos. Incluye pruebas automáticas y documentación Swagger.',
      en: 'Product catalog with a REST API and a web page: search, filters, JWT login, and a panel where only the administrator can change products. Includes automated tests and Swagger documentation.',
      fr: "Catalogue de produits avec API REST et page web : recherche, filtres, connexion avec JWT et un panneau où seul l'administrateur peut modifier les produits. Comprend des tests automatisés et une documentation Swagger."
    }
  },
  {
    id: 'express-travels',
    title: 'Express Travels',
    image: '/projects/express-travels.webp',
    tech: ['Node.js', 'Express', 'EJS'],
    demo: 'https://mustapha-travels-0e23.onrender.com',
    repo: 'https://github.com/taph1/express_travels',
    description: {
      es: 'Web de una agencia de viajes. El servidor crea una página para cada destino a partir de un archivo JSON, con plantillas EJS, e incluye un panel para gestionar los destinos.',
      en: 'Travel agency website. The server builds a page for each destination from a JSON file using EJS templates, and includes a panel to manage the destinations.',
      fr: "Site d'une agence de voyages. Le serveur crée une page pour chaque destination à partir d'un fichier JSON avec des templates EJS, et comprend un panneau de gestion des destinations."
    }
  },
  {
    id: 'tecno-tiendas',
    title: 'Tecno Tiendas API',
    image: '/projects/tecno-tiendas.webp',
    tech: ['Node.js', 'Express', 'REST API'],
    demo: 'https://tecno-tiendas.onrender.com',
    repo: 'https://github.com/taph1/Tecno_Tiendas',
    description: {
      es: 'API REST para consultar las ventas de una cadena de tiendas de tecnología: clientes ordenados por apellido y búsquedas por tienda o por cliente.',
      en: 'REST API to look up sales for a chain of technology shops: customers sorted by surname, and searches by shop or by customer.',
      fr: "API REST pour consulter les ventes d'une chaîne de magasins de technologie : clients triés par nom et recherches par magasin ou par client."
    }
  },
  {
    id: 'biblioteca',
    title: 'Biblioteca API',
    image: '/projects/biblioteca.webp',
    tech: ['Node.js', 'Express', 'REST API'],
    demo: 'https://biblioteca-mustapha.onrender.com',
    repo: 'https://github.com/taph1/Biblioteca-mustapha',
    description: {
      es: 'API REST de una biblioteca de libros electrónicos, con búsquedas por autor y por año de edición y control de errores.',
      en: 'REST API for an e-book library, with searches by author and by year of publication, and error handling.',
      fr: "API REST d'une bibliothèque de livres numériques, avec recherches par auteur et par année d'édition et gestion des erreurs."
    }
  },
  {
    id: 'mustacars',
    title: 'MustaCars',
    image: '/projects/mustacars.webp',
    tech: ['HTML', 'CSS', 'Docker', 'Nginx'],
    demo: 'https://mustacars.onrender.com',
    repo: 'https://github.com/taph1/MustaCars',
    description: {
      es: 'Web de alquiler de coches, furgonetas y motos, servida con Nginx dentro de un contenedor Docker.',
      en: 'Car, van and motorbike rental website, served by Nginx inside a Docker container.',
      fr: 'Site de location de voitures, de camionnettes et de motos, servi par Nginx dans un conteneur Docker.'
    }
  },
  {
    id: 'memory-game',
    title: 'Memory Game',
    image: '/projects/memory-game.webp',
    tech: ['JavaScript', 'Express', 'Docker'],
    demo: 'https://mustapha-game.onrender.com',
    repo: 'https://github.com/taph1/mustapha-game',
    description: {
      es: 'Juego de memoria de 16 casillas en JavaScript, con puntuación y animaciones. Empaquetado con Docker.',
      en: 'A 16-tile memory game in JavaScript, with scoring and animations. Packaged with Docker.',
      fr: 'Jeu de mémoire de 16 cases en JavaScript, avec score et animations. Empaqueté avec Docker.'
    }
  }
]

export default projects
