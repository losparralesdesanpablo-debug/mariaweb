"use client";

// Modo de entrada por niña, para evitar que la palma apoyada bloquee el Apple Pencil.
// - "pen":   solo responde el lápiz (Apple Pencil o lápiz activo compatible).
// - "touch": solo responde el dedo / toque.
// El ratón ("mouse") siempre pasa, para poder probar en escritorio.

import type { ModoEntrada } from "./types";
export type { ModoEntrada };

let modo: ModoEntrada = "pen"; // por defecto lápiz (el caso de María)

export function setModoEntrada(m: ModoEntrada) {
  modo = m;
}

export function getModoEntrada(): ModoEntrada {
  return modo;
}

// Devuelve true si el evento de puntero debe procesarse según el modo actual.
// Acepta tanto PointerEvent nativo como React.PointerEvent (ambos tienen pointerType).
export function aceptaPuntero(e: { pointerType?: string }): boolean {
  const t = e.pointerType;
  if (!t || t === "mouse") return true;
  return t === modo;
}
