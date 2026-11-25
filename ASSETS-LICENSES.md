# ASSETS-LICENSES.md — Registro de Fuentes y Licencias de Assets

> **Proyecto:** *Quindi: Estela de Polen* (*Quindi: Pollen Trail*)
> **Fecha de creación:** 2026-10-11
> **Objetivo:** Registro estricto de procedencia de cada asset para garantizar la independencia autoral y mitigar cualquier riesgo de propiedad intelectual o uso de recursos no licenciados.

---

## 1. Fuentes Tipográficas

| Tipografía | Autor / Fundición | Licencia | Ubicación / Uso | Enlace / Referencia |
|------------|-------------------|----------|-----------------|---------------------|
| **Fraunces** | Phaedra Charles, Flavia Zimbardi (Undercase Type) | SIL Open Font License (OFL 1.1) | Títulos, nombres de islas y logotipos de interfaz | [Google Fonts - Fraunces](https://fonts.google.com/specimen/Fraunces) |
| **Inter** | Rasmus Andersson | SIL Open Font License (OFL 1.1) | Textos de subtítulos, descripciones y menús diegéticos | [Google Fonts - Inter](https://fonts.google.com/specimen/Inter) |

---

## 2. Modelos 3D y Geometría

| Asset | Origen / Creador | Licencia | Descripción / Notas |
|-------|------------------|----------|---------------------|
| Modelo de Quindi (Colibrí) | Generado proceduralmente mediante Three.js Primitives & Custom BufferGeometry | MIT (Propietario del proyecto) | Geometría matemática pura: cuerpo de gota invertida, pico curvo, alas facetadas y plumas serpentina. Sin escaneo ni mallas de terceros. |
| Malla de la Isla Retoño | Procedural (Simplex Noise + mallas modulares de roca y vegetación) | MIT (Propietario del proyecto) | Algoritmo propio de alturas y cuencas hidrológicas. |
| Totumos y Cántaros de Lluvia | Modelado procedural en código | MIT (Propietario del proyecto) | Modelos paramétricos de calabaza y arcilla. |

---

## 3. Audio y Música

| Recurso | Tipo | Origen | Licencia | Protocolo de originalidad |
|---------|------|--------|----------|---------------------------|
| Banda sonora adaptativa | Audio procedural / Web Audio API | Síntesis nativa en código | MIT | Tonos generados mediante osciladores, filtros y FM emulando marimba y tiple. Sin samples de terceros. |
| Efectos de sonido (SFX) | Web Audio Synth | Código propio (`audio.js`) | MIT | Trinos de colibrí por modulación en frecuencia, campanas de bambú y arpegios de marimba sintetizados en tiempo real. |

---

## 4. Texturas y Shaders

| Shader / Textura | Tipo | Origen | Licencia |
|------------------|------|--------|----------|
| Thin-film Iridescence Shader | GLSL Custom Shader | Código original para Three.js | MIT |
| Shaders de Agua y Vegetación Estacional | GLSL Custom Shader | Código original para Three.js | MIT |

---

## 5. Declaración de Exclusión de Herramientas Restringidas
- **Queda estrictamente prohibida** la incorporación de archivos `.obj`, `.fbx`, `.gltf` o `.wav` de bibliotecas no auditadas o con cláusulas no comerciales (NC).
- Todo recurso futuro proveniente de bibliotecas CC0 (como Kenney.nl) deberá anotarse con hash SHA-256 y fecha de incorporación en este registro.
