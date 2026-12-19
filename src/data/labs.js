// Laboratorios de práctica. done: true = completado, false = pendiente, null = contenido del módulo.
const lab = (label, done = true) => ({ label, done });

export const labs = [
  {
    id: "devops-lab",
    title: "DevOps Lab: Docker y Kubernetes",
    status: "en curso",
    description:
      "Laboratorio práctico desde cero: un ejercicio por carpeta, con mi resolución y las salidas reales de la terminal como evidencia. Docker completo; Kubernetes en marcha.",
    tech: ["Docker", "Docker Compose", "Kubernetes", "PowerShell"],
    github: "https://github.com/NicoTecno/devops-lab",
    images: [],
    tracks: [
      {
        name: "Docker",
        progress: "12/12 ejercicios",
        steps: [
          lab("Contenedores, puertos y logs"),
          lab("Dockerfile, capas y caché"),
          lab("Volúmenes y redes"),
          lab("Variables de entorno"),
          lab("Docker Compose"),
          lab("Imágenes multi-stage"),
          lab("Seguridad y healthchecks"),
          lab("Proyecto final y registro"),
        ],
      },
      {
        name: "Kubernetes",
        progress: "en curso",
        steps: [
          lab("Clúster local y kubectl", false),
          lab("Pods y Deployments", false),
          lab("Services y ConfigMaps", false),
          lab("Probes, Ingress y rollback", false),
        ],
      },
    ],
  },
  {
    id: "observabilidad",
    title: "Observabilidad: Prometheus, Grafana y Datadog",
    status: "en estudio",
    description:
      "Tres módulos sobre una tienda simulada (TiendaYa) con varios microservicios, generador de carga e inyección de fallos para diagnosticar qué se rompió y por qué. Todo corre en local con Docker Compose.",
    tech: ["Prometheus", "Alertmanager", "Grafana", "Loki", "Tempo", "OpenTelemetry", "Datadog"],
    github: null,
    images: [
      { src: "media/observabilidad/grafana.webp", caption: "Grafana: salud de servicios, negocio y latencia en una vista" },
      { src: "media/observabilidad/prometheus-consulta.webp", caption: "PromQL: peticiones por servicio y status" },
      { src: "media/observabilidad/prometheus-alertas.webp", caption: "Reglas de alerta" },
      { src: "media/observabilidad/prometheus-targets.webp", caption: "Targets monitorizados" },
    ],
    tracks: [
      {
        name: "Prometheus",
        steps: [lab("Instrumentación propia", null), lab("PromQL y recording rules", null), lab("Alertmanager", null), lab("Exporters y sondas", null)],
      },
      {
        name: "Grafana",
        steps: [lab("Métricas, logs y trazas", null), lab("Correlación y exemplars", null), lab("Dashboards y alertas", null)],
      },
      {
        name: "Datadog",
        steps: [lab("APM entre Node.js y Python", null), lab("Logs y métricas propias", null), lab("Monitores y dashboard", null)],
      },
    ],
  },
];

// Laboratorios que también son proyectos: abren su ficha en el modal.
export const relatedLabs = ["api-idempotency-lab", "k8s-poc", "rabbitmq-orders-poc", "kafka-poc", "redis-poc", "vue-concepts-lab", "rick-morty-graphql-explorer"];
