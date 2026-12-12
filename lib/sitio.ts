/** La URL pública del deploy: la de producción en Vercel, o la local en desarrollo. */
export const URL_DEL_SITIO = new URL(
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000"
)

export const SITIO = {
  nombre: "Movilvet · Asistente",
  descripcion:
    "El asistente de Movilvet atiende por chat y por voz cuando la clínica está cerrada: turnos, consultas de stock y urgencias. El equipo lo ve todo en vivo.",
} as const
