import type { Categoria } from "../config"
import { libre, pila, reserva, solicitud } from "../guion"

export const VETERINARIA: Categoria = {
  id: "veterinaria",
  nombre: "Clínica veterinaria",
  servicios: [
    {
      id: "consulta",
      nombre: "Consulta veterinaria",
      descripcion:
        "Revisión general de perros y gatos con el veterinario. El primer paso si tu mascota está decaída, no come o tiene algo que te preocupa.",
      minutos: 30,
      precio: null,
      recurso: "consultorio",
    },
    {
      id: "vacunacion",
      nombre: "Vacunación",
      descripcion:
        "Vacunas de perros y gatos con revisión previa. Traé el carné si lo tenés.",
      minutos: 20,
      precio: null,
      recurso: "consultorio",
    },
    {
      id: "control",
      nombre: "Control o seguimiento",
      descripcion:
        "Para volver a ver a una mascota que ya consultó: control después de un tratamiento o de una cirugía.",
      minutos: 20,
      precio: null,
      recurso: "consultorio",
    },
  ],
  productos: [],
  presupuestos:
    "Accesorios y alimento (arneses, correas, collares, transportadoras): el equipo confirma stock y precio. Cirugías y estudios: se cotizan después de una consulta.",
  conocimiento: [
    {
      tema: "Urgencias",
      claves: [
        "urgencia",
        "emergencia",
        "24",
        "noche",
        "madrugada",
        "comió",
        "envenen",
        "atropell",
        "sangra",
        "convuls",
        "no respira",
      ],
      texto:
        "Si es una urgencia, no esperes turno: vení a la clínica en horario o llamá al 095 000 151. De noche, Movilvet atiende urgencias las 24 horas en Av. General Flores 3421, Montevideo, teléfono 2208 1515.",
    },
    {
      tema: "Stock de productos",
      claves: [
        "arnés",
        "arnes",
        "correa",
        "collar",
        "alimento",
        "ración",
        "racion",
        "transportadora",
        "tienen",
        "stock",
        "venden",
      ],
      texto:
        "El stock cambia todos los días. Te tomo la consulta con lo que buscás (producto, tamaño o peso de tu mascota) y el equipo te confirma si lo tienen y el precio.",
    },
    {
      tema: "Socios",
      claves: ["socio", "socia", "plan", "cuota", "mensual", "afiliar"],
      texto:
        "Movilvet tiene plan de socios. Las condiciones y la cuota te las pasa el equipo: dejo registrada tu consulta para que te escriban.",
    },
  ],
  ejemplos: [
    {
      icono: "consulta",
      titulo: "Arnés para gato",
      pregunta: "¿Tienen arnés para gato?",
    },
    {
      icono: "agenda",
      titulo: "Vacunar a mi perro",
      pregunta: "Quiero vacunar a mi perro el sábado",
    },
    {
      icono: "persona",
      titulo: "Es una urgencia",
      pregunta: "Mi perro comió algo raro y está vomitando",
    },
    {
      icono: "consulta",
      titulo: "Hacerme socio",
      pregunta: "¿Cómo me hago socio?",
    },
    {
      icono: "agenda",
      titulo: "Mi gata no come",
      pregunta: "Mi gata no come desde ayer, ¿me la pueden ver mañana?",
    },
    {
      icono: "consulta",
      titulo: "¿Están abiertos?",
      pregunta: "¿Hasta qué hora abren hoy?",
    },
  ],
  pedidos: [],
  guiones: [
    {
      pasos: [
        { cliente: "Hola, ¿tienen arnés para gato?" },
        {
          accion: "search_knowledge",
          entrada: () => ({ consulta: "arnés stock" }),
        },
        {
          agente:
            "¡Hola! El stock cambia todos los días, así que te lo confirma el equipo. ¿Para qué tamaño de gato es?",
        },
        { cliente: "Es chiquita, unos 3 kilos. Soy {nombre}" },
        {
          accion: "create_request",
          entrada: (c) => ({
            tipo: "presupuesto",
            detalle:
              "Arnés para gata de unos 3 kg, quiere saber si hay y el precio",
            nombre: c.nombre,
          }),
          guardar: "pedido",
        },
        {
          agente: (d) =>
            `Listo, quedó la consulta ${solicitud(d).codigo}. Mañana a primera hora te escriben con stock y precio.`,
        },
      ],
    },
    {
      canal: "whatsapp",
      pasos: [
        { cliente: "Hola, quiero vacunar a mi perro el sábado" },
        {
          accion: "check_availability",
          entrada: (c) => ({ servicio: "vacunacion", fecha: c.datos.sabado }),
          guardar: "agenda",
        },
        {
          agente: (d) =>
            `¡Hola! El sábado tengo a las ${libre(d, 1)}, ${libre(d, 6)} o ${libre(d, 12)}. ¿Cuál te queda mejor?`,
        },
        { cliente: (d) => `A las ${libre(d, 6)}. Soy {nombre}` },
        {
          accion: "book_appointment",
          entrada: (c) => ({
            servicio: "vacunacion",
            fecha: c.datos.sabado,
            hora: libre(c.datos, 6),
            nombre: c.nombre,
          }),
          guardar: "reserva",
        },
        {
          agente: (d) =>
            `Listo, vacunación el ${reserva(d).dia} a las ${reserva(d).hora}. Tu código es ${reserva(d).codigo}. Traé el carné si lo tenés.`,
        },
      ],
    },
    {
      canal: "voz",
      pasos: [
        { cliente: "Hola, mi gata no come desde ayer y está muy quieta" },
        {
          agente:
            "Qué preocupación. ¿Vomita, le cuesta respirar o tiene la panza hinchada? Así veo si conviene que la veamos ya.",
        },
        { cliente: "No, solo está decaída" },
        {
          accion: "check_availability",
          entrada: (c) => ({ servicio: "consulta", fecha: c.fecha }),
          guardar: "agenda",
        },
        {
          agente: (d) =>
            `La puede ver un veterinario a las ${libre(d, 0)}. ¿Te la reservo?`,
        },
        { cliente: "Sí, por favor. {nombre}" },
        {
          accion: "book_appointment",
          entrada: (c) => ({
            servicio: "consulta",
            fecha: c.fecha,
            hora: libre(c.datos, 0),
            nombre: c.nombre,
            nota: "Gata sin comer desde ayer, decaída, sin vómitos",
          }),
          guardar: "reserva",
        },
        {
          agente: (d) =>
            `Listo, a las ${reserva(d).hora}. Tu código es ${reserva(d).codigo}. Si empeora antes, vení directo.`,
        },
      ],
    },
    {
      canal: "instagram",
      pasos: [
        { cliente: "Hola! Cómo me hago socio?" },
        {
          accion: "search_knowledge",
          entrada: () => ({ consulta: "socio plan" }),
        },
        {
          agente:
            "¡Hola! Movilvet tiene plan de socios y las condiciones te las pasa el equipo. ¿Te dejo la consulta para que te escriban?",
        },
        { cliente: "Sí dale" },
        {
          accion: "create_request",
          entrada: (c) => ({
            tipo: "presupuesto",
            detalle: "Quiere hacerse socio, pide condiciones y cuota",
            nombre: c.nombre,
          }),
          guardar: "pedido",
        },
        {
          agente: (d) =>
            `Hecho, ${pila(String(d.nombre))}. Consulta ${solicitud(d).codigo}: te escriben por acá.`,
        },
      ],
      resuelta: false,
    },
    {
      unaVez: true,
      resuelta: false,
      pasos: [
        {
          cliente:
            "Mi perro se comió un chocolate entero hace un rato, ¿qué hago?",
        },
        {
          accion: "handoff_to_human",
          entrada: () => ({
            motivo: "Perro comió un chocolate entero, posible intoxicación",
          }),
        },
        {
          agente:
            "Es una urgencia: traelo ya a la clínica o llamá al 095 000 151. Ya le avisé al veterinario que vas.",
        },
      ],
    },
  ],
}
