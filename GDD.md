# QUINDI: Estela de Polen — Documento de Diseño (GDD v0.1)

> **Título internacional provisional:** *Quindi: Pollen Trail*
> **Género:** Plataformas y aventura 3D de sandbox (colecciones, exploración, desafíos compactos)
> **Público:** Para todo público (PEGI 7 / ESRB E), con un techo de habilidad alto para jugadores expertos y speedrunners
> **Plataformas objetivo:** PC (Steam), consolas actuales; vertical slice en navegador (WebGL/WebGPU)
> **Autoría:** IP 100 % original del portafolio Future Systems — v0.1, 2026-10-11

---

## 0. Pilares de diseño

| # | Pilar | Qué significa en la práctica |
|---|-------|------------------------------|
| 1 | **"Moverse ya es divertido"** | Moverse en un espacio vacío debe ser satisfactorio antes de añadir cualquier objetivo. Controles precisos, inercia legible y movimientos que se pueden encadenar. |
| 2 | **"Tu rastro cambia el mundo"** | El jugador no solo atraviesa el escenario: lo **siembra**. El camino recorrido se convierte en terreno. |
| 3 | **"Una curiosidad cada 10 segundos"** | La densidad de descubrimiento es la métrica principal del diseño de niveles: siempre hay algo que llama a desviarse. |
| 4 | **"El mismo lugar, otra estación"** | Cada isla tiene dos estados ecológicos (seca y de lluvias) que reorganizan el espacio y duplican su valor. |
| 5 | **"Calidez sin violencia"** | Los enemigos se **purifican**, no se matan. El conflicto se resuelve con empatía. |

---

## 1. Narrativa base

### Mundo: el Archipiélago de Floralta
Un archipiélago de **islas flotantes** que se mantienen en el cielo gracias a las raíces del **Guayacán Mayor**, un árbol colosal que florece en amarillo. Cada año ocurre la **Gran Floración**: los colibríes mensajeros llevan el **Primer Polen** del Guayacán a cada isla y con él comienzan las estaciones. Sin estaciones, no hay floración; sin floración, las islas pierden sus raíces y empiezan a descender hacia el mar de nubes.

### Conflicto
**Gris**, el espíritu del viejo **Volcán Grisalla**, lleva siglos dormido. Recuerda que cada erupción arrasó lo que amaba y ha llegado a una conclusión: *si nada cambia, nada se pierde*. Para conseguirlo, cubre Floralta con un velo de ceniza que **detiene las estaciones** (la "Gran Pausa"). Las islas quedan atrapadas en una sequía perpetua, los guardianes de cada isla se cubren de **hollín** y el Primer Polen se dispersa en forma de **Gotas de Ámbar**.

### Protagonista y motivación
**Quindi** es el colibrí más pequeño de la bandada mensajera, el que nunca llegaba a tiempo. Cuando la ceniza deja varada a la bandada, Quindi es el único lo bastante pequeño para volar bajo el velo. Su viaje es una **carrera de relevos**: recuperar el Ámbar, devolver las estaciones isla por isla y llegar a la cumbre del volcán.

### Arco y resolución (sin rescates ni secuestros)
- **Acto I — Retoño:** Quindi aprende a sembrar estelas de polen y descubre que puede "llamar a la lluvia".
- **Acto II — Migración:** al recorrer 7 islas, Quindi purifica a los **Tiznados** (los guardianes cubiertos de hollín), cuya historia revela por qué Gris le teme al cambio.
- **Acto III — Cumbre:** en el volcán, Quindi no derrota a Gris: le muestra que la **ceniza volcánica fertiliza la tierra** (un hecho real de la ecología volcánica). Gris acepta transformarse en el suelo de una nueva isla. El cambio es pérdida, pero también floración.
- **Post-juego — Isla del Eclipse:** desafíos maestros y el secreto del primer colibrí.

### Tono
Cálido, curioso y con humor amable. Diálogos breves con personalidad. Sin rescatar a una princesa, sin castillos y sin un villano reptil que secuestra.

---

## 2. Personaje principal: Quindi

| Atributo | Definición |
|----------|------------|
| **Especie** | Colibrí antropomorfizado del tamaño de una mano (dentro del mundo), con postura semierguida |
| **Silueta (prueba de sombra)** | Cuerpo en forma de **gota invertida** + **pico de aguja curvo** + alas sobredimensionadas + **dos plumas caudales largas** en forma de serpentina (inspiradas en el silfo coludo). Reconocible solo por su silueta |
| **Paleta** | Plumaje **verde-turquesa iridiscente** (shader de interferencia de película delgada), **gorguera coral** en la garganta y ojos grandes de color ámbar |
| **Indumentaria** | Ninguna. Ni gorra, ni overol, ni guantes, ni bigote: la identidad viene del plumaje |
| **Personalidad** | Impaciente, optimista, se distrae con todo lo brillante; habla en trinos (con subtítulos interpretativos) |
| **Voz** | Trinos y zumbidos procesados. **Sin** exclamaciones características, sin acento caricaturizado ni frases de muletilla |
| **HUD diegético** | **Salud = 3 plumas caudales** que se pierden visiblemente al recibir daño y se recuperan en los bebederos. **Néctar = brillo de la gorguera**, que se atenúa al agotarse. Casi no hay interfaz en pantalla |

**Compañera cooperativa (2 jugadores):** **Tomi**, su hermana mayor, un colibrí de plumaje violeta y cobre con los mismos movimientos (ver §3.4).

---

## 3. Mecánicas insignia

### 3.1 Conjunto de movimientos base

| Movimiento | Entrada | Descripción | Antecedente público de más de 20 años (patente expirada) | Diferencia propia |
|------------|---------|-------------|----------------------------------------------------------|-------------------|
| **Saltito** | A | Salto variable con coyote time y buffer | Convención universal de las plataformas (años 80) | Animación de aleteo y caída "planeada" |
| **Aleteo** | Mantener A en el aire | **Vuelo estacionario** que gasta Néctar; permite apuntar y corregir | Flotación limitada en plataformas de los 90 | Se ata a la economía de Néctar: es un recurso que se gestiona, no un salto extra |
| **Dardo** | B en el aire | Impulso instantáneo en 8 direcciones (1 por salto, 2 con un Canto) | Air-dash en acción 2D de los 90 | Deja una **estela de polen** muy densa (ver 3.2) |
| **Reversa** ⭐ | B + atrás | **Invierte el vector de velocidad** conservando la magnitud: Quindi "vuela hacia atrás" como un colibrí real | Sin equivalente directo conocido → **requiere FTO** | Deshace saltos mal calculados, permite rebotes en cadena y rutas de speedrun |
| **Picada** | Z en el aire | Descenso en barrena con el pico: perfora suelo blando, rebota en enemigos como un pogo | Rebote tipo pogo en plataformas de 1989 | Abre túneles en suelo blando de estación de lluvias y entierra semillas |
| **Libar** | Acercarse a una flor + X | Beber de una flor: **recarga Néctar** y **recoge el polen** de esa especie | — | Interacción central del bucle principal |
| **Trepa de musgo** | Contra una pared de musgo | Agarrarse y saltar desde paredes **solo con musgo** | Wall-jump genérico | Restringido a superficies sembradas: el jugador **crea** sus propias paredes trepables |

### 3.2 ⭐ Mecánica insignia 1: **Estela de Polen** (el recorrido se vuelve terreno)
Mientras lleva polen en el pico, Quindi deja una **estela de motas** a lo largo de su trayectoria. Tras un "pulso" de 0,6 s, la estela **germina** según la especie del polen:

| Polen (especie ficticia) | Lo que germina en la estela | Uso típico |
|--------------------------|-----------------------------|------------|
| **Trepadora Ámbar** | Un sarmiento sólido que sigue la curva exacta del vuelo | Puentes y rampas que **dibujas volando** |
| **Calabacín Saltarín** | Vainas-calabaza elásticas | Trampolines en el punto donde ya pasaste |
| **Musgo Terciopelo** | Una alfombra de musgo adherente | Convierte paredes lisas en paredes trepables |
| **Nenúfar Errante** | Hojas flotantes | Caminos sobre agua (más útil en estación de lluvias) |
| **Farolito** | Flores bioluminiscentes | Iluminan cuevas y atraen o repelen criaturas nocturnas |
| **Espino Dormido** | Setos espinosos | Barreras que desvían a los enemigos |

**Reglas de equilibrio**
- **Presupuesto de estela**: cada carga de polen germina como máximo **12 m**; libar de nuevo la renueva.
- **Marchitez**: lo germinado dura 8 s (los Cantos lo amplían) y luego se seca, así que hay que moverse con ritmo.
- **Legibilidad**: cada polen tiene **color + forma + sonido** propios (accesible para daltónicos).

### 3.3 ⭐ Mecánica insignia 2: **Polinización Cruzada** (combinación emergente)
Quindi tiene **2 ranuras de polen**. Si las dos están llenas, la estela germina como **híbrido**:

| Combinación | Híbrido | Efecto |
|-------------|---------|--------|
| Trepadora + Calabacín | **Liana elástica** | Tirachinas: tensa y suelta para salir lanzado |
| Musgo + Nenúfar | **Esponja flotante** | Plataforma que absorbe agua y sube con la marea |
| Farolito + Espino | **Faro espinoso** | Torre de luz que mantiene alejados a los enemigos sombríos |
| Trepadora + Musgo | **Escalera viva** | Escalera vertical en espiral |
| Calabacín + Farolito | **Linterna-rebote** | Trampolín que deja una marca de luz al usarlo |
| … | 15 combinaciones en total | Las más raras se descubren experimentando (registro en la Libreta de Campo) |

**Polinizar el mundo:** el polen también se puede **depositar en plantas dormidas** del escenario (polinización directa). Por ejemplo, una flor-catapulta gigante solo se abre con polen de Calabacín, y un árbol-ascensor solo crece con Trepadora. Esto convierte cada isla en un **ecosistema-puzle**.

### 3.4 ⭐ Mecánica insignia 3: **Temporadas** (el mismo lugar, otra estación)
Cada isla tiene un **Cántaro de Lluvia** (y luego varios). Al activarlo, la isla pasa de la **Estación Seca** a la **Estación de Lluvias** (o al revés) con una transición coreografiada de unos 6 s:

| Sistema | Estación Seca | Estación de Lluvias |
|---------|---------------|---------------------|
| **Agua** | Cauces vacíos que sirven de cañones transitables | Ríos y lagunas; el nivel del agua sube según una simulación sencilla por cuencas |
| **Flora** | Plantas cerradas y espinos | Floración masiva: aparecen flores con polen nuevo |
| **Fauna** | Criaturas de calor, como lagartijas de piedra | Criaturas de humedad, como sapos campana y libélulas |
| **Suelo** | Duro (no se puede perforar) | Blando (Picada abre túneles) |
| **Ámbar** | Un conjunto A de Gotas de Ámbar | Un conjunto B, distinto y ubicado en otros lugares |

- **Tormentas Súbitas** (sorpresa de escenario): en ciertos desafíos, un **rayo-semilla** desata una tormenta de 60 a 90 s que transforma la física del nivel de forma surrealista: viento lateral constante, gotas gigantes como plataformas o gravedad "de burbuja" en un volumen acotado. El efecto es temporal y siempre se anuncia con una señal visual y sonora propia.
- **Diferencia clave**: no se activa con un objeto-flor que se toca, sino con un **sistema ecológico persistente** que el jugador controla y que se apoya en precedentes públicos de **mundos con dos estados** (juegos de los años 90).

### 3.5 Cooperativo: **Estelas Cruzadas**
- Dos jugadores (Quindi y Tomi) en pantalla compartida o en línea.
- Donde **se cruzan** las estelas de ambas, germina automáticamente un **híbrido de intersección**, aunque cada jugador lleve un solo polen.
- Hay desafíos exclusivos del cooperativo (los **Nidos Gemelos**) diseñados alrededor de esos cruces.
- **No** existe un "modo asistente con puntero" para el segundo jugador: ambos son personajes completos.

### 3.6 Interacción con criaturas: **Simbiosis** (sin capturas, monturas ni invocaciones)
- Muchas criaturas tienen una flor en el cuerpo. Si Quindi las **poliniza**, cambian de **estado**: un armadillo jardinero hace florecer su caparazón y se convierte en un trampolín fijo; un sapo campana pasa a croar en ritmo y abre compuertas.
- Las criaturas **nunca** son controladas, montadas, capturadas ni invocadas, y **nunca** combaten por el jugador.
- Los enemigos **tiznados** (cubiertos de hollín) se purifican con una Picada o con una estela de Farolito. Al purificarse sueltan Chaquiras y vuelven a ser fauna pacífica.

---

## 4. Estructura de niveles

### 4.1 Macroestructura
```text
              ┌──────────────────────────────┐
              │   GUAYACÁN MAYOR (hub vivo)  │  ← crece rama a rama con el Ámbar
              └──────────────┬───────────────┘
        Vuelos Migratorios (transiciones jugables sobre raíles de viento)
   ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┬──────┐
  Isla1  Isla2  Isla3  Isla4  Isla5  Isla6  Isla7  Isla8  Cumbre ─► Post-juego
```

| # | Isla | Bioma / fantasía | Polen nuevo | Guardián tiznado | Giro de temporadas |
|---|------|------------------|-------------|------------------|--------------------|
| 1 | **Retoño** | Huertos de guayaba y colinas suaves (tutorial) | Trepadora, Calabacín | — (jefe tutorial: Nube de Hollín) | Introduce el Cántaro |
| 2 | **Desierto de Cardón** | Cactus columnares, cañones de arenisca | Espino | **Lagarto Chimenea** | Los cauces secos se vuelven ríos rápidos |
| 3 | **Manglar Salobre** | Raíces aéreas, mareas, cangrejos violinistas | Nenúfar | **Anguila Fumarola** | Marea alta / marea baja |
| 4 | **Páramo Frailejón** | Niebla, frío de altura (el Néctar se gasta más rápido) | Musgo | **Polilla Escarcha** | Nevada contra deshielo |
| 5 | **Ciudad Colmena** | Metrópoli vertical de insectos, mercado y festival | — (Cantos raros) | **Escarabajo Capataz** | Feria diurna contra verbena nocturna |
| 6 | **Selva Nublada** | Dosel, bromelias, puentes colgantes | Farolito | **Tucán Tiznado** | El aguacero llena las bromelias y crea "piscinas aéreas" |
| 7 | **Ingenio de Hollín** | Trapiche industrial del velo: engranajes y vapor | — (todo el arsenal) | **La Caldera** (mecánica) | Calderas encendidas contra apagadas |
| 8 | **Cueva Murciélaga** | Bioluminiscencia y murciélagos nectarívoros rivales | Híbridos raros | **DJ Quiróptera** (jefe rítmico) | Eclipse interior |
| — | **Cumbre Grisalla** | El volcán: ceniza y lava fría | Todo | **Gris** (encuentro narrativo) | La última temporada, la que Quindi crea |
| ★ | **Isla del Eclipse** | Post-juego: geometría onírica | — | Desafíos maestros | Las dos estaciones a la vez |

### 4.2 Anatomía de una isla
Cada isla es un **sandbox abierto** (unos 400 × 400 m jugables) con:
1. **Zona núcleo**: pueblo de NPC, bebedero de checkpoint, vendedores y Cántaro de Lluvia.
2. **Senderos de descubrimiento**: 6 a 10 subzonas temáticas con su propio puzle ecológico.
3. **Totumos** 🥥: calabazas huecas que llevan a **desafíos compactos y lineales** de 1 a 4 minutos (equivalentes funcionales a los minicursos del género, pero con entrada y estética propias). Hay de 10 a 15 por isla.
4. **Bordados de Cueva**: secciones en **perspectiva lateral** donde Quindi recorre un **mural de petroglifos** dentro de la roca. Su regla es distinta: la estela **no puede cruzarse a sí misma**, lo que crea un puzle de trazado continuo.
5. **Nido del Guardián**: arena del jefe.
6. **Capa estacional**: alrededor del 40 % del Ámbar solo existe en la estación opuesta.

### 4.3 Marco de diseño de nivel: **Semilla → Brote → Flor → Fruto**
Es la estructura de 4 tiempos que usa cada Totumo y cada subzona:

| Tiempo | Propósito | Ejemplo (Totumo "Liana Ventosa", Isla 2) |
|--------|-----------|------------------------------------------|
| **Semilla** | Presentar una idea sin riesgo | Una liana elástica sobre suelo firme |
| **Brote** | Desarrollarla con un riesgo moderado | Lianas sobre un abismo, con viento lateral |
| **Flor** | **Girarla**: la idea se usa de forma inesperada | Hay que lanzarse *contra* el viento usando Reversa en el aire |
| **Fruto** | Cierre y recompensa | Secuencia final con las tres variantes y Ámbar a la vista |

### 4.4 Métricas de densidad (guía para diseñadores)
- **≤ 10 s** entre estímulos (algo visible que invite a acercarse).
- **3 niveles de colocación del Ámbar**: *en el camino* (40 %), *desviándose del camino* (40 %) y *de maestría* (20 %).
- **Línea de visión hacia el siguiente objetivo** desde cada bebedero.
- **Ningún callejón sin salida sin recompensa**: como mínimo, Chaquiras o una pista ambiental.

---

## 5. Bucle de progresión (core game loop)

```mermaid
flowchart LR
    A["Moverse y explorar"] --> B["Detectar curiosidad"]
    B --> C["Libar / sembrar estela / polinizar"]
    C --> D["El mundo reacciona"]
    D --> E["Recompensa: Chaquiras, Ámbar, secreto"]
    E --> A
    E --> F["Ámbar hace crecer el Guayacán"]
    F --> G["Nuevas islas y Vuelos Migratorios"]
    F --> H["Cántaros extra y temporadas"]
    E --> I["Chaquiras compran Cantos y plumajes"]
    I --> J["Nuevas formas de abordar islas antiguas"]
    G --> A
    H --> A
    J --> A
```

| Escala | Duración | Bucle |
|--------|----------|-------|
| **Micro** | 5–30 s | Moverse → curiosidad → interacción con polen → reacción → recompensa |
| **Meso** | 10–25 min | Explorar una subzona o Totumo → Ámbar → activar la temporada → la isla se reorganiza → más Ámbar |
| **Macro** | 1–3 h por isla | Purificar al guardián → nueva rama del Guayacán → nueva isla → volver a islas antiguas con nuevos pólenes y Cantos (al estilo *metroidvania-lite*) |

### Economía y progresión
| Recurso | Fuente | Uso |
|---------|--------|-----|
| **Gotas de Ámbar** (unas 650 en total) | Desafíos, puzles, jefes, NPC | **Progresión principal**: hacen crecer el Guayacán con requisitos suaves (siempre hay más Ámbar disponible del necesario) |
| **Chaquiras** | Enemigos purificados, exploración | Comprar **Cantos**, plumajes y decoraciones del hub |
| **Plumas de Región** (50 por isla) | Escondidas, una moneda por isla | **Teñir el plumaje** de Quindi con patrones regionales |
| **Cantos** | Tiendas y secretos | Modificadores equipables (ver abajo) |

**Cantos (modificadores):** hay 3 ranuras pentagrama. Ciertos pares forman **Armonías** con un bonus extra si están en ranuras contiguas. Ejemplos: *Canto del Rocío* (la estela dura +50 %), *Canto Veloz* (2 Dardos por salto), *Canto del Eco* (las Reversas dejan polen) y *Armonía Rocío + Eco* (las estelas de Reversa duran el doble). El sistema de **contigüidad y armonías** es propio y se diferencia de sistemas de un solo modificador equipado.

### Accesibilidad
- **Modo Brisa**: Néctar infinito, plumas extra y caídas con regreso suave al último punto seguro.
- Todo el polen se distingue por color, forma y sonido; los controles se pueden reasignar; hay opción de mantener o pulsar para el Aleteo.
- Sin vidas ni "Game Over": solo se reaparece en el último bebedero.

### Monetización
Juego **premium**. Sin loot boxes ni microtransacciones de progresión. Las expansiones (DLC) serían de islas nuevas.

---

## 6. Dirección de arte y sonido

### 6.1 Arte: **"Lámina Botánica Iridiscente"**
- **Referencia madre:** las láminas de la **Real Expedición Botánica del Nuevo Reino de Granada (1783–1816)**, obras de dominio público. Se reinterpretan con dibujos propios (no se usan fotografías de terceros: ver la auditoría).
- **Render:** formas estilizadas de volumen suave, **iridiscencia de película delgada** en plumas e insectos, **dispersión subsuperficial** en pétalos y hojas, y contornos finos de "tinta de naturalista" en los bordes.
- **Paleta (HSL personalizada):** turquesa `hsl(172 65% 45%)`, coral `hsl(8 85% 64%)`, azafrán `hsl(42 95% 58%)`, magenta orquídea `hsl(318 60% 55%)` e índigo nocturno `hsl(238 45% 22%)`. **Se evitan a propósito los primarios planos** (rojo, azul, amarillo y verde puros) característicos de otras franquicias.
- **Interfaz:** una **Libreta de Campo**, con papel de algodón, etiquetas manuscritas y sellos de herbario. Es diegética y mínima.
- **Tipografías:** Fraunces (títulos) e Inter (interfaz), ambas de Google Fonts con licencia OFL.

### 6.2 Sonido y música
- **Estilo:** fusión **colombiana y latinoamericana con electrónica orgánica**: tiple, gaitas, marimba de chonta, cuatro y bombo, junto a sintetizadores cálidos. **Composición 100 % original.**
- **Música adaptativa:** capas por estación (en seca, tiple y percusión seca; en lluvias, marimba, lluvia percusiva y coros) y transición sincronizada al compás cuando se activa el Cántaro.
- **Zumbido de alas afinado** ⭐: el zumbido de Quindi cambia de tono con su velocidad y **se cuantiza a la tonalidad** de la pista activa, de modo que el jugador "toca" la banda sonora al moverse.
- **Paleta de efectos de sonido propia:**
  - Chaquira: arpegio de marimba de 3 notas, **descendente**.
  - Ámbar: un motivo de 5 notas en modo **dórico**, con campanas de bambú.
  - Salto: un trino breve sin barrido de tono ascendente.
- **Proceso de originalidad:** contratos de obra por encargo con garantía de originalidad, **prohibido usar música de terceros como guía temporal** (temp tracks) y comparación del contorno melódico de cada motivo contra la música del género (ver la auditoría §4).
- **Colaboración cultural:** músicos tradicionales acreditados y remunerados. La música tradicional se usa como **estilo**, nunca copiando grabaciones ni obras protegidas.

---

## 7. Auditoría preventiva de propiedad intelectual
Ver el documento dedicado: **[`IP-AUDIT.md`](./IP-AUDIT.md)**.

---

## 8. Riesgos de diseño y mitigación
| Riesgo | Mitigación |
|--------|------------|
| Las estelas pueden "romper" niveles (atajos no previstos) | Presupuesto de 12 m, marchitez y superficies **no sembrables** (roca volcánica) en zonas críticas; los atajos de speedrun se aceptan de forma deliberada |
| La combinatoria de híbridos confunde | Introducción progresiva (1 híbrido por isla) y Libreta de Campo con el registro de descubrimientos |
| El Néctar como recurso frustra a jugadores casuales | Flores abundantes, el Modo Brisa y un tutorial de gestión en la Isla 1 |
| El cambio de estación pide mucha producción de arte | Kit modular de terreno con "variantes estacionales" generadas por reglas (agua, flora y materiales), y no a mano |
