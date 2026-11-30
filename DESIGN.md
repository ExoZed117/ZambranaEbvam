---
name: ZambranaEbvam
description: Portafolio inmersivo en 3D; cristal de obsidiana en escala de grises.
colors:
  ink: "#050505"
  panel: "#101010"
  text: "#f2f2f2"
  soft: "#d4d4d4"
  muted: "#a3a3a3"
  line: "#2a2a2a"
  strong: "#6f6f6f"
typography:
  display:
    fontFamily: "Syncopate, Space, sans-serif"
    fontSize: "clamp(36px, 6.2vw, 100px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Space, sans-serif"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  all: "0px"
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.ink}"
    rounded: "{rounded.all}"
    height: "52px"
---

## Overview
Un racimo de cristales de obsidiana, renderizado en tiempo real, es el escenario de todo el sitio. Se ensambla al cargar, se fragmenta al bajar (un fragmento da un paso al frente por cada tema y cada proyecto tiene una forma propia: escudo, procesador, señal de alarma, cruz, bucle, flecha, torre y grano de café) y se vuelve a unir en el contacto.

## Colors
Solo grises sobre negro. La jerarquía se construye con luz, tamaño y peso, nunca con color.

## Typography
Syncopate Bold local para titulares en mayúsculas; Space Grotesk local (alias Space) para cuerpo y controles.

## Layout
Capítulos a pantalla completa. En escritorio el texto va a la izquierda (máximo 620px, 780px en portadas) y el cristal a la derecha, con un degradado que protege la lectura. Bajo 900px el cristal va arriba y el texto abajo. Índice lateral de capítulos solo en escritorio.

## Motion
La escena es el único momento protagonista. Las líneas de los titulares suben desde una máscara y el resto les sigue. El puntero inclina levemente el racimo. Con `prefers-reduced-motion` la escena queda fija por capítulo y los textos solo funden.

## Portrait
`public/media/ebvam-{520,900}.webp`: retrato en blanco y negro recortado, el mismo del CV.

## Do's and Don'ts
- Do conservar datos reales, ES/EN y enlaces existentes.
- Do mantener contraste, foco visible, pausa de movimiento y movimiento reducido.
- Don't añadir color de acento, brillos de neón ni efectos que compitan con el cristal.
- Don't presentar imágenes provisionales como capturas reales de proyectos.
