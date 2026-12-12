import type { Ejemplo, Negocio, Producto, Servicio } from "./config"
import { VETERINARIA } from "./catalogo/veterinaria"

/**
 * Movilvet, sede Costa Urbana Shopping.
 */
export const NEGOCIO: Negocio = {
  nombre: "Movilvet",
  direccion:
    "Costa Urbana Shopping, planta baja, entrada por el estacionamiento (Av. Giannattasio, Ciudad de la Costa)",
  telefono: "095 000 151",
  horario: {
    0: [["10:00", "21:00"]],
    1: [["10:00", "22:00"]],
    2: [["10:00", "22:00"]],
    3: [["10:00", "22:00"]],
    4: [["10:00", "22:00"]],
    5: [["10:00", "22:00"]],
    6: [["10:00", "22:00"]],
  },
  paso: 30,
  recursos: { consultorio: 1 },
  categorias: [VETERINARIA],
  conocimiento: [
    {
      tema: "Horarios",
      claves: ["horario", "abren", "cierran", "abierto", "domingo", "feriado"],
      texto:
        "Lunes a sábado de 10 a 22 y domingos de 10 a 21.",
    },
    {
      tema: "Ubicación",
      claves: [
        "dónde",
        "donde",
        "dirección",
        "direccion",
        "llegar",
        "estacionamiento",
        "shopping",
      ],
      texto:
        "En Costa Urbana Shopping, planta baja, del lado norte, con entrada por el estacionamiento. Compartimos frente con Ser Animal.",
    },
    {
      tema: "Pagos",
      claves: ["pago", "pagar", "tarjeta", "visa", "efectivo", "débito"],
      texto:
        "Aceptamos Visa. Por otros medios de pago, consultá en la clínica.",
    },
  ],
  limites: [
    "No diagnostiques ni indiques medicamentos o dosis por lo que cuenta el cliente: ofrecé una consulta.",
    "Si la mascota no respira bien, sangra mucho, convulsiona, fue atropellada o comió algo tóxico, decile que es una urgencia y que vaya ya a la clínica o llame.",
    "No confirmes stock ni precios de productos: tomá la consulta y decí que el equipo la responde.",
  ],
}

export const servicios = (n: Negocio): Servicio[] =>
  n.categorias.flatMap((c) => c.servicios)

export const productos = (n: Negocio): Producto[] =>
  n.categorias.flatMap((c) => c.productos)

/** Las sugerencias del chat, alternando categorías para que se vea la variedad. */
export function ejemplos(n: Negocio): Ejemplo[] {
  const largo = Math.max(...n.categorias.map((c) => c.ejemplos.length))
  return Array.from({ length: largo }, (_, i) =>
    n.categorias.flatMap((c) => c.ejemplos[i] ?? [])
  ).flat()
}
