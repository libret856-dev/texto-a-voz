# Texto a Voz (Text-to-Speech)

Aplicacion web que convierte texto escrito en voz utilizando la **Web Speech API** del navegador. No requiere librerias externas ni conexion a internet.

## Funcionalidades

- Escribir o pegar texto en un area de texto
- Seleccionar entre las voces disponibles del sistema
- Ajustar velocidad (0.5x - 2.0x), tono (0.5 - 2.0) y volumen (0 - 1)
- Controles de reproduccion: Reproducir, Pausar, Reanudar y Detener
- Indicador visual de estado (reproduciendo, en pausa, detenido)

## Tecnologias

- HTML5
- CSS3 (Flexbox, Grid, diseño responsivo)
- JavaScript vanilla (Web Speech API)

## Como usar

1. Abre el archivo `index.html` en un navegador moderno (Chrome, Edge, Firefox).
2. Escribe o pega el texto que deseas escuchar.
3. Selecciona una voz del listado (opcional).
4. Ajusta velocidad, tono y volumen a tu preferencia.
5. Presiona **Reproducir** para escuchar el texto.
6. Usa **Pausa**, **Reanudar** y **Detener** para controlar la reproduccion.

## Compatibilidad

- Funciona en Chrome, Edge, Firefox y Safari.
- La Web Speech API esta disponible en navegadores modernos. En algunos navegadores puede requerir interaccion del usuario (click) antes de reproducir.
