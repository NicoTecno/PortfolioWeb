// Proyectos del portfolio.
// category: filtros por área · flow: arquitectura resumida · images: rutas dentro de public/
export const projects = [
  {
    "id": "meshchat",
    "title": "MeshChat",
    "description": "Mensajería sin internet ni servidores: una red mesh sobre Bluetooth Low Energy con cifrado de extremo a extremo.",
    "tech": [
      "Kotlin",
      "Android",
      "Jetpack Compose",
      "BLE",
      "Cryptography",
      "Room"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "Mobile",
      "Seguridad"
    ],
    "github": "https://github.com/NicoTecno/MeshChat",
    "live": null,
    "highlights": [
      "Diseño de un protocolo propio (paquetes, fragmentación, ACK de punta a punta) separado de Android en un módulo JVM puro (mesh-core).",
      "Enrutamiento por inundación controlada con caché de vistos y store-and-forward.",
      "Criptografía aplicada: identidad por firmas Ed25519 y cifrado de mensajes privados con X25519 + HKDF + AES-256-GCM, con límites conocidos documentados."
    ],
    "flow": [
      "UI Compose",
      "ChatService",
      "MeshRouter",
      "BLE / GATT",
      "Nodos vecinos"
    ],
    "images": []
  },
  {
    "id": "gestor-tareas-tiempo-real",
    "title": "Gestor de Tareas en Tiempo Real",
    "description": "Aplicación fullstack colaborativa con sincronización en tiempo real. Frontend en React y backend en Express con Socket.io, PostgreSQL, autenticación JWT y roles.",
    "tech": [
      "TypeScript",
      "React",
      "Node.js",
      "Socket.io",
      "PostgreSQL",
      "JWT",
      "Docker"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "Fullstack"
    ],
    "github": "https://github.com/NicoTecno/GestorTareasTiempoReal",
    "live": "https://gestor-tareas-frontend-mu.vercel.app",
    "highlights": [
      "API REST con validación de entrada (Zod), autenticación JWT y manejo de errores centralizado.",
      "Tiempo real con Socket.io: eventos task:created, task:updated, task:deleted y project:created.",
      "Backend contenedorizado con Docker Compose y base PostgreSQL con healthcheck.",
      "Tests de controladores y middlewares (login, registro, token inválido, visibilidad de tareas por rol)."
    ],
    "flow": [
      "React",
      "REST + Socket.io",
      "Express + JWT",
      "PostgreSQL"
    ],
    "images": [
      {
        "src": "media/gestor-tareas-tiempo-real/acceso.webp",
        "caption": "Pantalla de acceso de la demo en vivo"
      }
    ]
  },
  {
    "id": "sistema-de-reserva",
    "title": "Sistema de Reservas",
    "description": "Reservas de clases particulares con login de Google, subida de comprobantes, notificaciones en tiempo real y panel de administración. Next.js App Router sobre Supabase.",
    "tech": [
      "TypeScript",
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "React"
    ],
    "status": "completo",
    "year": "2025",
    "category": [
      "Fullstack"
    ],
    "github": "https://github.com/NicoTecno/SistemaDeReserva",
    "live": "https://sistema-de-reserva-eight.vercel.app",
    "highlights": [
      "Autenticación OAuth con cookies de sesión SSR (@supabase/ssr).",
      "Tiempo real con postgres_changes para notificar al instante sin polling.",
      "Subida y revisión de comprobantes en almacenamiento en la nube y notificaciones push del navegador."
    ],
    "flow": [
      "Next.js",
      "Supabase Auth",
      [
        "Postgres",
        "Realtime",
        "Storage"
      ]
    ],
    "images": [
      {
        "src": "media/sistema-de-reserva/reservar.webp",
        "caption": "Vista de alumno: elegir día y horario"
      }
    ]
  },
  {
    "id": "warehouse-grpc",
    "title": "Warehouse gRPC",
    "description": "Servicio de depósito en Go que implementa los cuatro modos de gRPC: unario, server streaming, client streaming y bidireccional.",
    "tech": [
      "Go",
      "gRPC",
      "Protocol Buffers"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Backend"
    ],
    "github": "https://github.com/NicoTecno/warehouse-grpc",
    "live": null,
    "highlights": [
      "Los 4 modos de comunicación: GetProduct, WatchStock, ReportStockMovements, NegotiateRestock."
    ],
    "flow": [
      "Navegador",
      "WebSocket",
      "Puente Node.js",
      "gRPC",
      "Servidor Go"
    ],
    "images": [
      {
        "src": "media/warehouse-grpc/unario.webp",
        "caption": "Unario"
      },
      {
        "src": "media/warehouse-grpc/server-streaming.webp",
        "caption": "Server streaming"
      },
      {
        "src": "media/warehouse-grpc/client-streaming.webp",
        "caption": "Client streaming"
      },
      {
        "src": "media/warehouse-grpc/bidireccional.webp",
        "caption": "Bidireccional"
      }
    ]
  },
  {
    "id": "rag-search",
    "title": "RAG Search",
    "description": "Búsqueda semántica sobre tus documentos con RAG: respuestas con cita del archivo y del fragmento exacto.",
    "tech": [
      "React",
      "Express",
      "PostgreSQL",
      "pgvector",
      "LLM",
      "Docker"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "IA",
      "Fullstack"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Búsqueda híbrida: similitud vectorial (pgvector, coseno) + palabras clave, fusionadas con RRF.",
      "Embeddings 100 % locales; la generación es opcional y la app funciona sin clave de LLM.",
      "Citas verificables en cada respuesta."
    ],
    "flow": [
      "Documentos",
      "Embeddings locales",
      "pgvector + texto",
      "Fusión RRF",
      "Respuesta con citas"
    ],
    "images": []
  },
  {
    "id": "taskflow",
    "title": "TaskFlow",
    "description": "Tablero Kanban con Vue 3, TypeScript y Pinia: roles, arrastrar y soltar accesible y un servidor simulado dentro del navegador.",
    "tech": [
      "Vue",
      "TypeScript",
      "Pinia",
      "Vitest",
      "Vite",
      "Accessibility"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Arquitectura por features con fronteras impuestas por ESLint.",
      "Servidor simulado (latencia, permisos por rol, validaciones y fallos configurables) intercambiable por una API real con una variable de entorno.",
      "Accesibilidad: alternativa por teclado para mover tarjetas y anuncio de la nueva posición."
    ],
    "flow": [
      "Vue 3",
      "Pinia",
      "Mock server",
      "Roles y fallos"
    ],
    "images": [
      {
        "src": "media/taskflow/tablero.webp",
        "caption": "Tablero Kanban"
      },
      {
        "src": "media/taskflow/equipo.webp",
        "caption": "Equipo y roles"
      },
      {
        "src": "media/taskflow/arrastrar-y-soltar.webp",
        "caption": "Arrastrar y soltar"
      }
    ]
  },
  {
    "id": "orders-api",
    "title": "Orders API (REST)",
    "description": "REST nivel 3 (HATEOAS) con versionado, paginación por cursor, rate limiting y caché condicional.",
    "tech": [
      "Java",
      "Spring Boot",
      "REST",
      "HATEOAS",
      "React"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Backend"
    ],
    "github": "https://github.com/NicoTecno/orders_api",
    "live": null,
    "highlights": [
      "Los cuatro niveles del modelo de madurez de Richardson aplicados de verdad.",
      "Paginación cursor-based, ETag/caché condicional y rate limiting."
    ],
    "flow": [
      "React",
      "REST + HATEOAS",
      "Spring Boot",
      "H2"
    ],
    "images": []
  },
  {
    "id": "order-service",
    "title": "Order Service",
    "description": "Microservicio de órdenes de compra con Spring Boot, JWT, PostgreSQL y CI.",
    "tech": [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "JWT",
      "Docker",
      "CI/CD"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Backend",
      "Infra"
    ],
    "github": "https://github.com/NicoTecno/order_service",
    "live": null,
    "highlights": [
      "Arquitectura en capas y seguridad con JWT.",
      "Contenedores con Docker Compose y documentación OpenAPI.",
      "Pruebas con JUnit/Mockito/MockMvc y CI."
    ],
    "flow": [
      "Cliente",
      "JWT",
      "Controller",
      "Service",
      "Repository",
      "PostgreSQL"
    ],
    "images": []
  },
  {
    "id": "glacier-melt",
    "title": "Glacier Melt",
    "description": "Juego en primera persona en Unity: derretís un glaciar para descubrir qué hay en el fondo del hielo, vendés lo que encontrás y bajás cada vez más.",
    "tech": [
      "Unity",
      "C#",
      "Marching Cubes",
      "Game dev"
    ],
    "status": "prototipo jugable",
    "year": "2026",
    "category": [
      "Juegos"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Hielo deformable generado con Marching Cubes.",
      "5 niveles, tienda, frío, dificultad, guardado y 3 minijuegos.",
      "Más de 130 verificaciones automáticas."
    ],
    "flow": [
      "Derretir",
      "Encontrar",
      "Vender",
      "Mejorar",
      "Bajar más"
    ],
    "images": [
      {
        "src": "media/glacier-melt/ovni.webp",
        "caption": "Caverna del OVNI"
      },
      {
        "src": "media/glacier-melt/menu.webp",
        "caption": "Menú y modos de juego"
      },
      {
        "src": "media/glacier-melt/ruinas.webp",
        "caption": "Ruinas de la expedición"
      },
      {
        "src": "media/glacier-melt/bunker.webp",
        "caption": "Búnker"
      },
      {
        "src": "media/glacier-melt/piano.webp",
        "caption": "Minijuego del piano"
      }
    ]
  },
  {
    "id": "wizard-arena-2d",
    "title": "WizardArena 2D",
    "description": "Juego 2D de acción y mazmorras en Unity: salas con puertas, hechizos, jefes, loot, tienda y partidas guardadas.",
    "tech": [
      "Unity",
      "C#",
      "Game dev"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Juegos"
    ],
    "github": "https://github.com/NicoTecno/WizardArena2D",
    "live": null,
    "highlights": [
      "Arquitectura de scripts por dominio: Core, Rooms, Spells, Bosses, Interactables, Levels, UI, Interfaces.",
      "Interfaces de comportamiento (IDamageable, IBurnable, ISlowable, IKnockbackable) y efectos de hechizo componibles (EffectStrategy: quemadura, cadena, empuje).",
      "Datos de niveles y efectos como ScriptableObjects; guardado de partida (SaveData) y flujo de escenas (SceneFlow).",
      "Jefes con múltiples partes y ataques (LavaWurmBoss, BossMissileBattery, CentralTurret)."
    ],
    "flow": [
      "Salas",
      "Hechizos",
      "Efectos componibles",
      "Jefes",
      "Guardado"
    ],
    "images": [
      {
        "src": "media/wizard-arena-2d/aldea.webp",
        "caption": "La aldea"
      },
      {
        "src": "media/wizard-arena-2d/menu.webp",
        "caption": "Menú principal"
      },
      {
        "src": "media/wizard-arena-2d/nivel.webp",
        "caption": "Nivel 1: la fortaleza"
      },
      {
        "src": "media/wizard-arena-2d/magma.webp",
        "caption": "Forja de lava"
      },
      {
        "src": "media/wizard-arena-2d/jefe.webp",
        "caption": "Jefe: el gusano de lava"
      },
      {
        "src": "media/wizard-arena-2d/grimorio.webp",
        "caption": "Grimorio de hechizos"
      }
    ]
  },
  {
    "id": "rpg-combat-api",
    "title": "RPG Combat API",
    "description": "API REST para un sistema de combate RPG por turnos. TypeScript y Express con la lógica separada en servicios, tests con Jest, Docker y CI con GitHub Actions.",
    "tech": [
      "TypeScript",
      "Node.js",
      "Express",
      "Jest",
      "Docker",
      "REST API"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Backend",
      "Infra"
    ],
    "github": "https://github.com/NicoTecno/rpg-combat-api",
    "live": null,
    "highlights": [
      "Separación servidor/servicio y lógica de combate testeable con mocks del azar.",
      "Pipeline mínimo de integración continua: instalar, testear y validar el build de Docker."
    ],
    "flow": [
      "Cliente",
      "Express",
      "Servicio de combate",
      "Respuesta del turno"
    ],
    "images": []
  },
  {
    "id": "monitor-precios",
    "title": "Monitor de Precios",
    "description": "Herramienta de scraping y monitoreo de precios con alertas automáticas. Rastrea cambios de precios en e-commerce y los visualiza con gráficos históricos interactivos.",
    "tech": [
      "JavaScript",
      "Node.js",
      "React",
      "MongoDB",
      "Playwright",
      "Web Scraping"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Fullstack"
    ],
    "github": "https://github.com/NicoTecno/MonitorPrecios",
    "live": "https://monitor-precios-rho.vercel.app",
    "highlights": [
      "Chequeos programados con node-cron y avisos por Telegram.",
      "Scraping con Playwright e historial en MongoDB."
    ],
    "flow": [
      "node-cron",
      "Playwright",
      "Comparar precio",
      "MongoDB",
      "Telegram"
    ],
    "images": []
  },
  {
    "id": "gestor-clases",
    "title": "GestorClases",
    "description": "App Android para profesores: alumnos, clases, calendario, estados de pago y cierre del mes.",
    "tech": [
      "Kotlin",
      "Android",
      "Jetpack Compose",
      "Room",
      "Firebase"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Mobile"
    ],
    "github": "https://github.com/NicoTecno/GestorClases",
    "live": null,
    "highlights": [
      "Capa de datos con Room (DAOs para alumnos, clases y horarios fijos) y repositorios.",
      "Sincronización en la nube (CloudSyncManager), exportación a Excel y servicio de calendario."
    ],
    "flow": [
      "Compose",
      "ViewModel",
      [
        "Room",
        "Firestore"
      ],
      "Excel"
    ],
    "images": []
  },
  {
    "id": "steadydots",
    "title": "SteadyDots",
    "description": "App Android contra el mareo en vehículos, para pasajeros: puntos discretos sobre otras apps que se mueven según la aceleración. No es un producto médico.",
    "tech": [
      "Kotlin",
      "Android",
      "Jetpack Compose",
      "Coroutines",
      "DataStore",
      "JUnit"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "Mobile"
    ],
    "github": "https://github.com/NicoTecno/SteadyDots",
    "live": null,
    "highlights": [
      "Motor de movimiento separado de Android (filtrado de señal, orientación y resorte crítico) con tests unitarios.",
      "Superposición sobre otras apps, servicio en primer plano y acceso rápido desde Quick Settings.",
      "Versión inicial: las pruebas en teléfono real están pendientes."
    ],
    "flow": [
      "Sensores",
      "Filtro de señal",
      "Resorte crítico",
      "Puntos sobre otras apps"
    ],
    "images": []
  },
  {
    "id": "lobbyup",
    "title": "LobbyUp",
    "description": "App Flutter para organizar partidas con amigos, con invitaciones que se muestran como una llamada entrante a pantalla completa.",
    "tech": [
      "Flutter",
      "Dart",
      "Firebase",
      "Node.js"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Mobile"
    ],
    "github": "https://github.com/NicoTecno/LobbyUp",
    "live": null,
    "highlights": [
      "Notificaciones push de alta prioridad con full-screen intent."
    ],
    "flow": [
      "App Flutter",
      "Firestore",
      "Servidor Node + FCM",
      "Llamada a pantalla completa"
    ],
    "images": []
  },
  {
    "id": "sututulab",
    "title": "SututuLab",
    "description": "Simulador lúdico de conducción manual y acústica de motores: llave, tacómetro, pedales y caja en H, con el sonido sintetizado en tiempo real con Web Audio.",
    "tech": [
      "TypeScript",
      "Web Audio API",
      "Vite",
      "Vitest"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "Frontend",
      "Juegos"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Simulación de paso fijo (240 Hz) separada del DOM y del audio mediante estado y eventos.",
      "Vehículos declarativos y tests de la simulación.",
      "Funciona sin archivos de audio: todo se sintetiza."
    ],
    "flow": [
      "Controles",
      "Simulación 240 Hz",
      "Eventos",
      [
        "Canvas / UI",
        "Web Audio"
      ]
    ],
    "images": [
      {
        "src": "media/sututulab/cockpit.webp",
        "caption": "Cockpit: llave, tacómetro, caja en H y pedales"
      }
    ]
  },
  {
    "id": "banking-ws",
    "title": "Banking SOAP",
    "description": "Servicio bancario SOAP contract-first con WS-Security y autorización por propiedad del recurso.",
    "tech": [
      "Java",
      "Spring Boot",
      "SOAP",
      "React"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Backend",
      "Seguridad"
    ],
    "github": "https://github.com/NicoTecno/banking-ws",
    "live": null,
    "highlights": [
      "Contract-first: las clases Java se generan desde banking.xsd.",
      "Operaciones de saldo, historial y transferencias (balance, transactionHistory, transfer).",
      "WS-Security (UsernameToken) y autorización por dueño de la cuenta."
    ],
    "flow": [
      "Cliente",
      "SOAP + WS-Security",
      "Spring-WS",
      "Servicio bancario"
    ],
    "images": [
      {
        "src": "media/banking-ws/transferencia.webp",
        "caption": "Transferencia completada"
      },
      {
        "src": "media/banking-ws/xml.webp",
        "caption": "El XML SOAP que viajó"
      },
      {
        "src": "media/banking-ws/historial.webp",
        "caption": "Historial de movimientos"
      }
    ]
  },
  {
    "id": "graphql-forum",
    "title": "GraphQL Forum",
    "description": "Foro con posts, comentarios anidados y tiempo real, para entender el ecosistema GraphQL de punta a punta.",
    "tech": [
      "TypeScript",
      "GraphQL",
      "Node.js",
      "React"
    ],
    "status": "prueba de concepto",
    "year": "2026",
    "category": [
      "Backend",
      "Fullstack"
    ],
    "github": "https://github.com/NicoTecno/graphql-forum",
    "live": null,
    "highlights": [
      "Consultas anidadas en una sola petición.",
      "Suscripciones en tiempo real."
    ],
    "flow": [
      "React",
      "Query / Subscription",
      "Apollo Server",
      "DataLoader"
    ],
    "images": [
      {
        "src": "media/graphql-forum/lista.webp",
        "caption": "Lista de posts"
      },
      {
        "src": "media/graphql-forum/detalle.webp",
        "caption": "Comentarios anidados"
      },
      {
        "src": "media/graphql-forum/sandbox.webp",
        "caption": "Apollo Sandbox"
      }
    ]
  },
  {
    "id": "orders-jsonrpc",
    "title": "Orders JSON-RPC",
    "description": "El mismo dominio de pedidos sobre JSON-RPC 2.0 implementado a mano con Flask.",
    "tech": [
      "Python",
      "Flask",
      "JSON-RPC",
      "React"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Backend"
    ],
    "github": "https://github.com/NicoTecno/orders-jsonRCP",
    "live": null,
    "highlights": [
      "Un protocolo RPC mínimo: parseo, errores estándar y batch, sin librería externa.",
      "Comparación directa con REST sobre el mismo dominio."
    ],
    "flow": [
      "React",
      "{method, params, id}",
      "Dispatcher Flask",
      "Pedidos"
    ],
    "images": [
      {
        "src": "media/orders-jsonrpc/pedidos.webp",
        "caption": "Consola de pedidos"
      },
      {
        "src": "media/orders-jsonrpc/batch.webp",
        "caption": "Varias llamadas enviadas como batch"
      },
      {
        "src": "media/orders-jsonrpc/alta.webp",
        "caption": "Alta de un pedido"
      }
    ]
  },
  {
    "id": "realtime-rooms",
    "title": "Realtime Rooms",
    "description": "Sala compartida en tiempo real sobre WebSocket nativo (ws, sin Socket.io): posiciones, presencia y chat.",
    "tech": [
      "Node.js",
      "WebSocket"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Backend"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Protocolo de mensajes propio: joined, moved, presence, chat.",
      "Por qué y cuándo prescindir de Socket.io."
    ],
    "flow": [
      "Clientes",
      "WebSocket",
      "Salas",
      "Broadcast"
    ],
    "images": []
  },
  {
    "id": "rick-morty-graphql-explorer",
    "title": "GraphQL vs REST Explorer",
    "description": "Explorador y playground que compara REST y GraphQL con peticiones reales contra la API de Rick & Morty.",
    "tech": [
      "React",
      "GraphQL",
      "REST"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Over-fetching, problema N+1 y selección de campos, medidos en peticiones, bytes y tiempo.",
      "Una visión honesta: también muestra casos donde REST le gana a GraphQL."
    ],
    "flow": [
      "React",
      [
        "REST",
        "GraphQL"
      ],
      "Peticiones, bytes y tiempo"
    ],
    "images": [
      {
        "src": "media/rick-morty-graphql-explorer/comparacion.webp",
        "caption": "Comparación REST vs GraphQL con peticiones reales"
      }
    ]
  },
  {
    "id": "rabbitmq-orders-poc",
    "title": "PoC RabbitMQ",
    "description": "Patrón productor/consumidor: una API publica pedidos en una cola y un worker simula el envío del mail de confirmación.",
    "tech": [
      "RabbitMQ",
      "Node.js",
      "Express",
      "Docker",
      "React"
    ],
    "status": "prueba de concepto",
    "year": "2026",
    "category": [
      "Backend",
      "Infra"
    ],
    "github": "https://github.com/NicoTecno/rabbitmq-orders-poc",
    "live": null,
    "highlights": [
      "Desacople entre recepción y procesamiento con una cola."
    ],
    "flow": [
      "API productora",
      "Cola durable",
      "Worker",
      "ack / nack"
    ],
    "images": []
  },
  {
    "id": "kafka-poc",
    "title": "PoC Kafka",
    "description": "Un topic persistente y dos consumer groups independientes leyendo el mismo stream de eventos de e-commerce.",
    "tech": [
      "Kafka",
      "Node.js",
      "Docker",
      "React"
    ],
    "status": "prueba de concepto",
    "year": "2026",
    "category": [
      "Backend",
      "Infra"
    ],
    "github": "https://github.com/NicoTecno/Kafka-poc",
    "live": null,
    "highlights": [
      "Diferencia real entre Kafka y una cola: el log persiste y varios grupos lo leen a su ritmo."
    ],
    "flow": [
      "Productor",
      "Topic persistente",
      [
        "Grupo estadísticas",
        "Grupo auditoría"
      ]
    ],
    "images": []
  },
  {
    "id": "redis-poc",
    "title": "PoC Redis",
    "description": "Cache-aside con Redis y TTL para una API externa lenta, con deduplicación de peticiones en vuelo y degradación elegante.",
    "tech": [
      "Redis",
      "Node.js",
      "Docker",
      "React"
    ],
    "status": "prueba de concepto",
    "year": "2026",
    "category": [
      "Backend",
      "Infra"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Prevención de cache stampede (deduplicación de peticiones en vuelo).",
      "Si Redis se cae, la API sigue respondiendo desde la fuente."
    ],
    "flow": [
      "API",
      "Redis",
      [
        "HIT: responder",
        "MISS: fuente → TTL"
      ]
    ],
    "images": []
  },
  {
    "id": "k8s-poc",
    "title": "PoC Kubernetes",
    "description": "El mismo Gateway + BFF de la PoC anterior, orquestado en un clúster Kubernetes local con kind.",
    "tech": [
      "Kubernetes",
      "Docker",
      "nginx",
      "Node.js"
    ],
    "status": "prueba de concepto",
    "year": "2026",
    "category": [
      "Infra"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Deployments, Services, ConfigMap y port-forward sobre un clúster local.",
      "Qué cambia (y qué no) al pasar de Docker Compose a Kubernetes.",
      "Los manifiestos están revisados pero todavía no se aplicaron a un clúster."
    ],
    "flow": [
      "nginx gateway",
      "BFF",
      [
        "Servicio usuarios",
        "Servicio productos"
      ]
    ],
    "images": []
  },
  {
    "id": "api-idempotency-lab",
    "title": "Idempotency Lab",
    "description": "Laboratorio sobre idempotencia: por qué bloquear el botón en la UI no alcanza y cómo el backend debe garantizar pagos únicos.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "CI/CD"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Backend",
      "Seguridad"
    ],
    "github": "https://github.com/NicoTecno/api-idempotency-lab",
    "live": "https://nicotecno.github.io/api-idempotency-lab/",
    "highlights": [
      "Pagos duplicados por doble clic, reintentos de red y scripts maliciosos.",
      "Claves de idempotencia en el servidor."
    ],
    "flow": [
      "Cliente + clave",
      "Servidor",
      [
        "Nueva: procesar",
        "Repetida: mismo resultado"
      ]
    ],
    "images": [
      {
        "src": "media/api-idempotency-lab/laboratorio.webp",
        "caption": "Interruptores para provocar y evitar el pago duplicado"
      }
    ]
  },
  {
    "id": "autoforge",
    "title": "AutoForge",
    "description": "Web local que automatiza el ciclo idea → plan → agentes → tests → código → ejecutar → corregir con un modelo local.",
    "tech": [
      "Python",
      "LLM",
      "Testing"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "IA"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "TDD guiado por un LLM: los tests se escriben primero y el bucle repara hasta que pasan o se agotan los intentos.",
      "Trazabilidad: cada llamada al modelo y cada corrida de tests queda registrada por proyecto."
    ],
    "flow": [
      "Idea",
      "Plan",
      "Tests",
      "Código",
      "Ejecutar y corregir"
    ],
    "images": []
  },
  {
    "id": "postulaciones-ai",
    "title": "Postulaciones AI",
    "description": "Asistente local para responder postulaciones laborales: arma la mejor respuesta verdadera a partir de tu propio banco de experiencia.",
    "tech": [
      "Python",
      "FastAPI",
      "SQLite",
      "LLM",
      "Docker"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "IA"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Pipeline de varias etapas: clasificar → ficha de habilidades → evidencia → redacción → controles → verificación.",
      "Principio de diseño explícito: no inventar experiencia; si falta una herramienta, la respuesta lo dice y lo compensa con evidencia real.",
      "Importadores de CV (PDF) y de repositorios de GitHub."
    ],
    "flow": [
      "Clasificar",
      "Buscar evidencia",
      "Redactar",
      "Verificar"
    ],
    "images": []
  },
  {
    "id": "multi-agent-local",
    "title": "Agentes locales (CrewAI)",
    "description": "Experimento documentado: cómo lograr que un modelo local (LM Studio) termine un proyecto usando CrewAI.",
    "tech": [
      "Python",
      "CrewAI",
      "LLM",
      "Testing"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "IA"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "v2: especificación cerrada, tests como contrato, herramienta run_command, verificación final fuera del LLM y configuración explícita (ventana de contexto, temperatura baja).",
      "v3: el control del proceso pasa a Python. Etapas (primero el núcleo, luego la web), los tests los corre el script (no el agente), reintentos con contexto limpio, replace_in_file en vez de reescribir archivos y tests restaurados antes de cada corrida.",
      "Lecciones concretas: los tracebacks con código de librerías consumen tokens inútiles; reescribir archivos enteros agota las iteraciones."
    ],
    "flow": [
      "Especificación",
      "Agentes CrewAI",
      "Tests externos",
      "Reintento"
    ],
    "images": []
  },
  {
    "id": "ai-voice-cloning-translator",
    "title": "Traductor con voz clonada",
    "description": "Traductor de voz en tiempo real con clonación de voz: hablás en español y se reproduce la frase traducida con tu propia voz.",
    "tech": [
      "Python",
      "PyTorch",
      "Whisper",
      "LLM",
      "Audio"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "IA"
    ],
    "github": "https://github.com/NicoTecno/ai-voice-cloning-translator",
    "live": null,
    "highlights": [
      "Pipeline de IA en tiempo real: transcripción → traducción → síntesis con voz clonada.",
      "Pestañas extra de RVC en tiempo real y song covers."
    ],
    "flow": [
      "Voz",
      "Whisper",
      "NLLB-200",
      "Chatterbox TTS",
      "Cable virtual"
    ],
    "images": []
  },
  {
    "id": "vmic",
    "title": "VMic",
    "description": "Micrófono virtual 100 % local: reducción de ruido, noise gate, cambio de voz y soundboard hacia Discord.",
    "tech": [
      "Python",
      "Audio"
    ],
    "status": "en desarrollo",
    "year": "2026",
    "category": [
      "IA"
    ],
    "github": "https://github.com/NicoTecno/vmic",
    "live": null,
    "highlights": [
      "Cadena de audio en tiempo real sin servicios externos ni cuentas."
    ],
    "flow": [
      "Micrófono",
      "Reducción de ruido",
      "Efectos",
      "Cable virtual",
      "Discord"
    ],
    "images": []
  },
  {
    "id": "cifrador-imagenes",
    "title": "Cifrador de imágenes",
    "description": "Cifra una imagen con una frase secreta y la convierte en un PNG de ruido; con la misma frase se recupera idéntica byte a byte.",
    "tech": [
      "Python",
      "Flask",
      "Cryptography"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Seguridad"
    ],
    "github": "https://github.com/NicoTecno/cifrador-imagenes",
    "live": null,
    "highlights": [
      "Derivación de clave con scrypt + sal aleatoria y cifrado autenticado.",
      "Todo ocurre en local: sin servidores, cuentas ni internet."
    ],
    "flow": [
      "Imagen + frase",
      "scrypt",
      "AES-GCM / ChaCha20",
      "PNG de ruido"
    ],
    "images": [
      {
        "src": "media/cifrador-imagenes/cifrar.webp",
        "caption": "Interfaz local de cifrado"
      }
    ]
  },
  {
    "id": "vue-concepts-lab",
    "title": "Vue Concepts Lab",
    "description": "Laboratorio de 14 miniproyectos, uno por concepto clave de Vue 3, con demo, explicación, errores comunes y tests.",
    "tech": [
      "Vue",
      "TypeScript",
      "Pinia",
      "Vitest",
      "Vite"
    ],
    "status": "didáctico",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Un concepto por carpeta: reactividad, ciclo de vida, props/emits/v-model, slots genéricos, composables, directivas, teleport, async/Suspense, Pinia, formularios, render functions, rendimiento."
    ],
    "flow": [
      "Concepto",
      "Demo en vivo",
      "Errores comunes",
      "Tests"
    ],
    "images": [
      {
        "src": "media/vue-concepts-lab/portada.webp",
        "caption": "Los 14 conceptos"
      },
      {
        "src": "media/vue-concepts-lab/reactividad.webp",
        "caption": "Demo de reactividad"
      },
      {
        "src": "media/vue-concepts-lab/slots.webp",
        "caption": "Slots genéricos"
      }
    ]
  },
  {
    "id": "interactive-glsl-fluid",
    "title": "Corriente · fluido GLSL",
    "description": "Corriente: hero interactivo con un shader GLSL de fluido que responde al mouse.",
    "tech": [
      "React",
      "three.js",
      "GLSL",
      "Vite"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": "https://github.com/NicoTecno/Interactive-GLSL-Fluid",
    "live": null,
    "highlights": [
      "Shader de fluido en GLSL integrado con React Three Fiber."
    ],
    "flow": [],
    "images": [
      {
        "src": "media/interactive-glsl-fluid/portada.webp",
        "caption": "Shader de fluido"
      },
      {
        "src": "media/interactive-glsl-fluid/movimiento.webp",
        "caption": "Respuesta al mouse"
      }
    ]
  },
  {
    "id": "landing-scrollstorytelling",
    "title": "Aconcagua · scrollytelling",
    "description": "Aconcagua: landing de scroll storytelling con animaciones por scroll.",
    "tech": [
      "React",
      "GSAP",
      "Vite"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": "https://github.com/NicoTecno/Landing-ScrollStorytelling",
    "live": null,
    "highlights": [
      "Narrativa guiada por scroll con GSAP y Lenis."
    ],
    "flow": [],
    "images": [
      {
        "src": "media/landing-scrollstorytelling/portada.webp",
        "caption": "Portada"
      },
      {
        "src": "media/landing-scrollstorytelling/scroll.webp",
        "caption": "Narrativa por scroll"
      }
    ]
  },
  {
    "id": "proyecto3d-nube-one",
    "title": "Nube One · 3D",
    "description": "Nube One: showcase 3D interactivo de producto.",
    "tech": [
      "React",
      "three.js",
      "Vite"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": "https://github.com/NicoTecno/proyecto3D-nube-one",
    "live": null,
    "highlights": [
      "Escena 3D interactiva con React Three Fiber."
    ],
    "flow": [],
    "images": [
      {
        "src": "media/proyecto3d-nube-one/producto.webp",
        "caption": "Showcase del producto"
      },
      {
        "src": "media/proyecto3d-nube-one/interaccion.webp",
        "caption": "Interacción 3D"
      }
    ]
  },
  {
    "id": "threejs-scrollytelling-journey",
    "title": "Viaje 3D por capas",
    "description": "Viaje 3D guiado por el scroll: las cuatro capas.",
    "tech": [
      "React",
      "three.js",
      "Vite"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Frontend"
    ],
    "github": "https://github.com/NicoTecno/threejs-scrollytelling-journey",
    "live": null,
    "highlights": [
      "Cámara y escena 3D controladas por el progreso del scroll."
    ],
    "flow": [],
    "images": [
      {
        "src": "media/threejs-scrollytelling-journey/capa.webp",
        "caption": "Primera capa"
      },
      {
        "src": "media/threejs-scrollytelling-journey/recorrido.webp",
        "caption": "Recorrido completo"
      }
    ]
  },
  {
    "id": "tateti",
    "title": "Ta-te-ti online",
    "description": "Ta-te-ti multijugador online con amigos, chat de partida y sala de espera.",
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Fullstack",
      "Juegos"
    ],
    "github": null,
    "live": null,
    "highlights": [
      "Autenticación con Supabase SSR (callback, login, registro).",
      "Server actions para juego y amistades.",
      "Tablero, chat y sala de espera como componentes de cliente."
    ],
    "flow": [
      "Next.js",
      "Server actions",
      "Supabase",
      "Partida y chat"
    ],
    "images": []
  },
  {
    "id": "dolarbot",
    "title": "DolarBot",
    "description": "Bot de Telegram que consulta la cotización oficial del dólar (Banco Nación) y avisa cuando supera los umbrales que definas. Python con scraping y API pública.",
    "tech": [
      "Python",
      "Telegram API",
      "Web Scraping"
    ],
    "status": "completo",
    "year": "2026",
    "category": [
      "Backend"
    ],
    "github": "https://github.com/NicoTecno/DolarBot",
    "live": null,
    "highlights": [
      "Scraping + API pública con tolerancia a fallos (si BNA no responde, muestra «no disponible»).",
      "Servidor Flask dummy para sobrevivir en hosting gratuito que exige un puerto abierto."
    ],
    "flow": [
      "Telegram",
      "Bot Python",
      [
        "BNA (scraping)",
        "dolarapi"
      ],
      "Alerta por umbral"
    ],
    "images": []
  },
  {
    "id": "proyecto-final-springboot",
    "title": "Proyecto Final Spring Boot",
    "description": "E-commerce de curso: API REST con Spring Boot, Spring Data JPA y Spring Security sobre MySQL (productos, pedidos, usuarios y stock), con frontend en React.",
    "tech": [
      "Java",
      "Spring Boot",
      "JPA",
      "MySQL",
      "React"
    ],
    "status": "curso",
    "year": "2025",
    "category": [
      "Backend",
      "Fullstack",
      "Cursos"
    ],
    "github": "https://github.com/NicoTecno/ProyectoFinal-SpringBoot",
    "live": null,
    "highlights": [
      "Arquitectura en capas: controller → service → repository.",
      "Regla de negocio de stock con excepción de dominio."
    ],
    "flow": [
      "React",
      "Controller",
      "Service",
      "Repository",
      "MySQL"
    ],
    "images": []
  },
  {
    "id": "backend-entrega-final",
    "title": "Backend e-commerce (curso)",
    "description": "Backend de e-commerce del curso de Backend de Coderhouse: sesiones, carritos, tickets, mocking, logging, documentación y tests.",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "Testing",
      "Swagger"
    ],
    "status": "curso",
    "year": "2024",
    "category": [
      "Backend",
      "Cursos"
    ],
    "github": "https://github.com/NicoTecno/Backend_Entrega_Final",
    "live": null,
    "highlights": [
      "Capas DAO → Repository → Service → Controller con DTOs.",
      "Autenticación con Passport (incluye login con GitHub), restauración de contraseña y limpieza programada de usuarios (intervalo configurable).",
      "Documentación Swagger (docs/Cart/cart.yaml, docs/Productos/products.yaml) y tests de integración."
    ],
    "flow": [
      "Controller",
      "Service",
      "Repository",
      "DAO",
      "MongoDB"
    ],
    "images": []
  },
  {
    "id": "ecommerce-react-native",
    "title": "E-commerce React Native (curso)",
    "description": "App de comercio electrónico en React Native: autenticación, perfil y compras (final del curso de React Native).",
    "tech": [
      "React Native",
      "Expo",
      "Firebase"
    ],
    "status": "curso",
    "year": "2024",
    "category": [
      "Mobile",
      "Cursos"
    ],
    "github": "https://github.com/NicoTecno/ecommerceReactNative",
    "live": null,
    "highlights": [
      "Flujo completo de compra y perfil en móvil."
    ],
    "flow": [
      "Expo",
      "Redux Toolkit",
      [
        "Firebase",
        "SQLite"
      ]
    ],
    "images": [
      {
        "src": "media/ecommerce-react-native/pantallas.webp",
        "caption": "Categorías, detalle y órdenes"
      }
    ]
  },
  {
    "id": "proyecto-final-dominguez",
    "title": "E-commerce React (curso)",
    "description": "E-commerce en React del curso de ReactJS de Coderhouse, con Firestore.",
    "tech": [
      "React",
      "Firebase"
    ],
    "status": "curso",
    "year": "2023",
    "category": [
      "Frontend",
      "Cursos"
    ],
    "github": "https://github.com/NicoTecno/ProyectoFinalDominguez",
    "live": null,
    "highlights": [
      "Catálogo y carrito con base de datos en la nube."
    ],
    "flow": [
      "React",
      "React Router",
      "Firestore"
    ],
    "images": []
  }
];

export const areaFilters = ["Todos", "Backend", "Fullstack", "Frontend", "Mobile", "IA", "Infra", "Seguridad", "Juegos", "Cursos"];

export const techFilters = ["React", "Next.js", "Vue", "TypeScript", "JavaScript", "Node.js", "Java", "Spring Boot", "Python", "Kotlin", "Docker"];
