<div align="center">

# 🎛️ KLANGWERK® — CREATIVE SOUND HOUSE
### `WE MAKE SOUND INTO IDENTITY.`
**LONDON · BERLIN · NEW YORK // INDEPENDENT MUSIC PRODUCTION & SONIC ARCHITECTURE**

[![Aesthetic](https://img.shields.io/badge/AESTHETIC-DARK_EXPERIMENTAL_EDITORIAL-080808?style=for-the-badge&labelColor=080808&color=C5FF36)](#)
[![Audio Engine](https://img.shields.io/badge/DSP_ENGINE-WEB_AUDIO_API_48kHz-151515?style=for-the-badge&labelColor=151515&color=FF4D00)](#)
[![Stack](https://img.shields.io/badge/STACK-REACT_18_·_TYPESCRIPT_·_TAILWIND_·_FRAMER_MOTION-080808?style=for-the-badge&labelColor=080808&color=F2F0EA)](#)
[![WCAG](https://img.shields.io/badge/ACCESSIBILITY-WCAG_2.2_AA%2FAAA-151515?style=for-the-badge&labelColor=151515&color=C5FF36)](#)

</div>

---

```text
SIGNAL PATH // MASTER BUS: -0.2 dBFS   |   SSL 4048 G+ / BUCHLA 200E   |   DOLBY ATMOS 7.1.4
20Hz ─────────── 250Hz ─────────── 1kHz ─────────── 4kHz ─────────── 12kHz ─────────── 20kHz
[███████░░░░]   [██████████░]     [████████░░░]    [███████████]    [██████░░░░░]     [████░░░░░░░]
```

## 01 // CONCEPTO CREATIVO & DIRECCIÓN DE ARTE

**KLANGWERK® (`music_corp`)** es una experiencia digital inmersiva de nivel **AWWWARDS / SITEINSPIRE** diseñada para una productora musical y casa de dirección sonora internacional. Fusiona la precisión acústica de un estudio de grabación de **Londres (Soho)**, la crudeza analógica de un sello underground de **Berlín (Kreuzberg)** y la dirección artística de una agencia creativa de **Nueva York (Tribeca)**.

### Paleta Cromática Calibrada (OLED & Estudio Analógico)

| Token | Hex | Rol en el Estudio | Contraste vs `#080808` |
| :--- | :--- | :--- | :--- |
| **Obsidian Void** | `#080808` | Lienzo principal en oscuridad profunda de sala de control | Base `1:1` |
| **Charcoal Console** | `#151515` | Chasis de consolas, módulos de rack y tarjetas interactivas | `1.18:1` |
| **Raw Bone** | `#F2F0EA` | Titulares monumentales, lectura editorial y telemetría activa | **`17.4:1 (AAA)`** |
| **Studio Slate** | `#929292` | Códigos de tiempo (`00:02:44.00`), números de serie y frecuencias | **`6.3:1 (AA)`** |
| **Acid Volt** | `#C5FF36` | Acento primario, formas de onda activas, picos VU y anillos de foco | **`15.8:1 (AAA)`** |
| **Electric Signal** | `#FF4D00` | Indicadores `REC / PEAK`, saturación de cinta y alertas de señal | **`5.6:1 (AA)`** |

---

## 02 // MOTOR DE SÍNTESIS WEB AUDIO API EN TIEMPO REAL

A diferencia de las plantillas con botones mudos, **KLANGWERK®** incorpora un **sintetizador procedural multipista y motor DSP en tiempo real** (`src/utils/soundEngine.ts`) construido sobre la **Web Audio API nativa (`AudioContext` + `AnalyserNode`)**:

- **6 Stems Musicales Procedurales en Vivo:** Cada proyecto del catálogo **SELECTED FREQUENCIES** sintetiza en tiempo real su propio universo sonoro (*Berlin Dub Techno*, *London UK Garage*, *Modular Cinema*, *Acid 303 Breakbeat*, *Sub Couture*, *Neo-Analog Tape*) con bombos sub-analógicos, cajas, hi-hats metálicos, bajos filtrados y acordes dub.
- **Visualizador FFT & Scrubbing Interactivo:** Análisis de espectro de frecuencias en vivo, controles de transporte (`PLAY / PAUSE / +25s`), scrubbing por clic o teclado (`ArrowLeft` / `ArrowRight`) y monitor global **ON AIR** en la barra superior.

---

## 03 // ARQUITECTURA DE SECCIONES (SIGNAL FLOW)

1. **`00 // HERO SECTION`** — Vídeo cinematográfico de consola analógica en loop, titular monumental *"WE MAKE SOUND INTO IDENTITY."*, módulo de carrete en vivo con osciloscopio interactivo e indicador de frecuencias (`20Hz — 20kHz`).
2. **`01 // ABOUT MANIFESTO`** — *"MORE THAN A STUDIO. A CREATIVE SOUND HOUSE."* Composición editorial asimétrica con métricas de rango dinámico (`124 dB`), fotografía de sintetizadores modulares y desglose de sedes (`LDN · BER · NYC`).
3. **`02 // SERVICES (01 — 06)`** — Tarjetas interactivas para *Music Production*, *Sound Design*, *Mixing & Mastering*, *Original Music*, *Audio Branding* y *Artist Development* con generador de tono de prueba (`TEST TONE`) y conexión directa con el formulario de encargo.
4. **`03 // SELECTED FREQUENCIES (PORTFOLIO)`** — Catálogo editorial estilo sello discográfico independiente con filtros por disciplina y reproductores Web Audio funcionales.
5. **`04 // THE STUDIO`** — *"WHERE IDEAS BECOME SOUND."* Galería Bento filtrable (*Consolas de mezcla*, *Sintetizadores*, *Micrófonos profesionales*, *Monitores de estudio*, *Sala de grabación*, *Hardware analógico*) con modal de inspección técnica.
6. **`05 // OUR PROCESS`** — Pipeline interactivo de 4 fases: `01 DISCOVER` → `02 CREATE` → `03 PRODUCE` → `04 DELIVER`.
7. **`06 // TESTIMONIALS`** — *"GOOD SOUND. REAL CONNECTIONS."* Bloques editoriales claramente etiquetados como contenido de demostración.
8. **`07 // CONTACT & COMMISSION`** — *"LET'S MAKE SOMETHING LOUD."* Formulario validado con **WCAG 2.2 Focusable Error Summary** (`role="alert"`) + errores inline vinculados por `aria-describedby`.

---

## 04 // INSTALACIÓN Y EJECUCIÓN LOCAL

```bash
# 1. Entrar al directorio del proyecto
cd music_corp

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo (Vite)
npm run dev

# 4. Compilar versión de producción
npm run build
```

---

<div align="center">
  <sub>Diseñado y desarrollado con inteligencia <b>UI/UX Pro Max</b> · <b>KLANGWERK® SOUND HOUSE</b></sub>
</div>
