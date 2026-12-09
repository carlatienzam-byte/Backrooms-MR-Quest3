# Backrooms MR · Meta Quest 3

Versión de **realidad mixta** del proyecto *Backrooms VR* (IES Carmen de Burgos Seguí), hecha en **A-Frame 1.7.1**.
El proyecto VR original (`EPE-IESCarmen-de-Burgos`) no se ha modificado: esto es un repositorio aparte.

## Qué añade

| | VR original | Esta versión |
|---|---|---|
| Interacción | Mandos: raycaster + gatillo | **Manos**: rayo desde la mano + **pellizco pulgar-índice** (los mandos siguen funcionando) |
| Modo | Solo VR | **AR / realidad mixta** (passthrough) + VR |
| Usuarios | Uno | **Varios a la vez**, sin servidor (WebRTC) |

## Tutorial animado

Al abrir la página por primera vez sale una presentación animada (unos 55 s) que explica la interfaz: manos y pellizco, modo AR y puerta, cruzar, teletransporte, menú de la muñeca y multiusuario. Se puede saltar, pausar y navegar con ◀ ▶. Después solo vuelve a salir con el botón **🎬 Ver tutorial** de la pantalla de inicio.
`?intro=1` la muestra siempre · `?intro=0` no la muestra nunca.
Lleva **locución con la voz de Carlos** (`audio/tutorial/escena0-8.mp3`). El botón 🔊/🔇 la quita. De fondo suena una **música original** compuesta para el proyecto (`audio/tutorial/musica_fondo.mp3`, bucle de 64 s: zumbido de fluorescentes, acordes y campanas) que baja sola cuando habla la voz; el botón 🎵 la quita. La primera vez sale una portada con «▶ Empezar», porque el navegador no deja sonar audio sin un toque previo.

## Cómo se usa en el Quest 3

1. Activa el seguimiento de manos en el Quest (*Configuración → Movimiento → Seguimiento de manos*).
2. Abre la página en el navegador del Quest, pulsa **ENTRAR** y después **AR** (o **VR**).
3. En **AR** aparece una **puerta** en tu aula, a 1,6 m delante de ti. A través de ella se ve el World 1.
   - **Cruza la puerta andando** para entrar (o pellizca el hueco).
   - Dentro, la misma puerta queda **detrás de ti** y se ve tu aula real a través de ella. Crúzala hacia atrás para volver.
4. Gestos:
   - **Mano derecha**: apunta y pellizca = clic (portales, máquina expendedora, vallas, etc.).
   - **Mano izquierda**: pellizca sobre un objeto = clic. Pellizca hacia el suelo, mantén y suelta = **teletransporte** (anillo verde = válido, rojo = pared).
   - **Palma izquierda hacia la cara** = menú: volver al aula, mover la puerta, ir al hub y giros de 45°. Se pulsa **tocándolo con el índice derecho**.

## Multiusuario

- Todos los que abran la misma dirección con la misma sala se ven entre sí: cabeza, manos, nombre y en qué mundo está cada uno. También se comparten los interruptores de sonido y de objetos del mundo en el que estéis juntos.
- Parámetros de la URL:
  - `?sala=1DAM` → sala (por defecto `backrooms-iescdb`)
  - `?nombre=Lucia` → nombre que ven los demás
  - `?multi=0` → desactivar el multiusuario
  - Se combinan con `&`: `index.html?sala=1DAM&nombre=Lucia`
- **Aula compartida**: en realidad mixta, las posiciones se envían respecto a la puerta. Para que los avatares coincidan con las personas reales, pegad una **marca en el suelo** y que cada uno coloque la puerta (menú → *Puerta aquí delante*) **desde esa marca, mirando hacia el mismo sitio**.
- Funciona sin servidor propio: los cascos se encuentran mediante relés públicos (Nostr) y luego se conectan directamente. Si la red del centro bloquea WebSockets o WebRTC, no se conectarán (en la esquina del menú aparece `⚪ sin red` o `👥 1`).

## Probar en el ordenador

- `index.html` → igual que la versión VR (WASD + ratón).
- `index.html?modo=aula` → simula el aula: se ve la puerta con la ventana al World 1. Muévete con WASD para cruzarla, o usa los botones del panel.

## Archivos nuevos

- `js/mr-core.js` → realidad mixta, puerta con stencil, manos, teletransporte y menú de muñeca.
- `js/multijugador.js` → avatares y sincronización.
- `js/intro.js` → tutorial animado (SVG + CSS, sin vídeo).
- `lib/trystero.min.js` → librería WebRTC (Trystero 0.27, empaquetada en local).
- `colisiones.js` → igual que el original, pero se desactiva en el aula y se reinicia tras cada salto.

## Capitán Clark perseguidor, pistola de flores y avatares

- **Capitán Clark** (`js/capitan.js`): uno solo en el hub. Si te ve (≤ 20 m, sin paredes en medio) suenan sus pasos y te persigue esquivando paredes (mapa `js/navgrid.js`). Si te pilla: fundido rojo, susto y vuelta al inicio. Margen de 20 s al entrar en el hub o tras pillarte. Reaparece a los 60 s lejos de todos. Se desactiva en la pantalla ENTRAR o con `?clark=0`.
- **Pistola** (en el pasillo de salida): se coge al pasar por encima. Disparo: gesto de pistola con los dedos bajando el pulgar (manos), gatillo derecho (mandos), clic o tecla F (ordenador). Si acierta, el capitán se convierte en un ramo de flores.
- **Avatares** (`js/avatares.js`): Chico / Chica / Neutro, elegidos en la pantalla ENTRAR junto con el nombre (o `?avatar=chica&nombre=Lucía`). Ahora son cuerpos provisionales; para usar GLB con animaciones basta con poner el archivo en `js/avatares.js`.
- **Modelos provisionales**: capitán = `captain_clark.glb` de siempre; ramo y pistola hechos con formas. Se cambian en `CLARK_CFG` y `PISTOLA_CFG` al principio de `js/capitan.js`.
- **Sonidos** originales en `audio/clark/`, salvo los disparos (`disparo1-5.mp3`): grabación de Freesound n.º 883068, autor «serutonin-deprivd», cortada en cinco disparos. Revisa su licencia en Freesound por si pide citar al autor.

## Créditos

- «[Deckard's Sidearm from Blade Runner](https://sketchfab.com/3d-models/deckards-sidearm-from-blade-runner-8c9c778d49864cd1bdc7661cba097b7d)» de Glowbox 3D — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (optimizado: `models/pistola.glb`).
- «[Bouquet](https://sketchfab.com/3d-models/bouquet-a9ee071fef3543a39317ae2368e6f852)» de naira001 — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (optimizado: `models/ramo.glb`).
- Disparos: «[A 1911 handgun being shot 5x times](https://freesound.org/s/883068/)» de serutonin-deprivd (Freesound), recortado en `audio/clark/disparo1-5.mp3`.
- Avatares y Capitán Clark: modelos de Carlos (Meshy). Música, efectos y tutorial: originales del proyecto.

<!-- creditos-modelos -->
## Créditos de los modelos 3D

Todos los modelos 3D proceden de [Sketchfab](https://sketchfab.com). Casi todos los modelos se han optimizado para la web (menos polígonos y texturas más ligeras), y algunos se han reescalado o animado. Ningún cambio altera su autoría. Lista completa también en [creditos.html](creditos.html).

- «[Aerial Grassy and Rocky Mountain 1](https://sketchfab.com/3d-models/aerial-grassy-and-rocky-mountain-1-6a805845da274a1a9312e19e1a8ad466)» de [Mike.xx](https://sketchfab.com/Mike.xx) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Asian Shrine](https://sketchfab.com/3d-models/asian-shrine-e9c5a53fdb09482ab64ac3024b0e2522)» de [Pikas](https://sketchfab.com/Pikas) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Backrooms VR](https://sketchfab.com/3d-models/backrooms-vr-d9b98eca8d064d0eafcd7f5484bb61ed)» de [carlcapu9](https://sketchfab.com/carlcapu9) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Bouquet](https://sketchfab.com/3d-models/bouquet-a9ee071fef3543a39317ae2368e6f852)» de [naira001](https://sketchfab.com/naira001) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Buda](https://sketchfab.com/3d-models/buda-745e8ae2a77b43d5a45f3bcb8f438164)» de [Horton](https://sketchfab.com/Horton) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Captain Clark](https://sketchfab.com/3d-models/captain-clark-9b29c14c900c43aea4434e6ce4772179)» de [Emiti.Owl](https://sketchfab.com/aekrupenko) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Captain Clark FIX](https://sketchfab.com/3d-models/captain-clark-fix-2899dd94e0ca44e88f01fef10c16f5d3)» de [FnafStuff](https://sketchfab.com/FnafStuff) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) · riggeado de nuevo y con animaciones añadidas (cojera e impacto)
- «[Cerezo floreciendo](https://sketchfab.com/3d-models/cerezo-floreciendo-9f2b66d968fd41f088f32173fe839dfe)» de [Suiteofart](https://sketchfab.com/Suiteofart) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Cloud Seeding](https://sketchfab.com/3d-models/cloud-seeding-df846b0aef0e42b9ad26e6d8e0244273)» de [Dr Nor Hafizah Adnan](https://sketchfab.com/norhafizah) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Deckard's Sidearm from Blade Runner](https://sketchfab.com/3d-models/deckards-sidearm-from-blade-runner-8c9c778d49864cd1bdc7661cba097b7d)» de [Glowbox 3D](https://sketchfab.com/ra3id) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) · optimizado; también se usa su imagen en el botón de disparo
- «[Forest Well](https://sketchfab.com/3d-models/forest-well-36191f7215cc4213a9707c97809c2211)» de [Sam](https://sketchfab.com/rawpuwnzl) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[grass](https://sketchfab.com/3d-models/grass-674d42354f6348a7a85fc06a7f004db5)» de [Georgeous](https://sketchfab.com/intice184) · [Licencia Estándar de Sketchfab](https://sketchfab.com/licenses) · no exige atribución; se cita igualmente
- «[Grass](https://sketchfab.com/3d-models/grass-c572f5724e20413faf9433e6a0a5d83e)» de [Adron](https://sketchfab.com/Adron) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Japanese armor, Edo period (1603-1868)](https://sketchfab.com/3d-models/japanese-armor-edo-period-1603-1868-0480d3d8b5fe4d9dbfdee854ce9f4bcf)» de [Global Digital Heritage and GDH-Afrika](https://sketchfab.com/GlobalDigitalHeritage) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es) · solo uso no comercial
- «[Japanese paper lanterns collection](https://sketchfab.com/3d-models/japanese-paper-lanterns-collection-484f311e91514be482f36234aad3934c)» de [patrakeevasveta](https://sketchfab.com/patrakeevasveta) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Japanese Restaurant](https://sketchfab.com/3d-models/japanese-restaurant-9b3c5076541148fca229edeb1a1b07ef)» de [annzep](https://sketchfab.com/annzep) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Japanese Stone Lantern](https://sketchfab.com/3d-models/japanese-stone-lantern-e0417d1e05984727a50f9ab1451d162d)» de [Sahir Virmani](https://sketchfab.com/sahirvirmani) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Japanese Temple](https://sketchfab.com/3d-models/japanese-temple-a210febbec4f454dbd0df1d142be06bc)» de [Jainesh Pathak](https://sketchfab.com/spectraut2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[low poly mazda mx-5 miata na (UPDATE)](https://sketchfab.com/3d-models/low-poly-mazda-mx-5-miata-na-update-819982eac6944241be32c62343c4d530)» de [SPDWKS](https://sketchfab.com/Speedy-Works) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Night Sky Visible Spectrum Monochromatic](https://sketchfab.com/3d-models/night-sky-visible-spectrum-monochromatic-cfb156f03a7341b8a0a0ba0445ca742d)» de [commonfactory](https://sketchfab.com/commonfactory) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[POLICE CAR - Belgian VW Transporter](https://sketchfab.com/3d-models/police-car-belgian-vw-transporter-35eaf9505e13464385404402ad865508)» de [Mickael Boitte](https://sketchfab.com/boittemike1) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es) · solo uso no comercial
- «[Retro-Futuristic Gas Station](https://sketchfab.com/3d-models/retro-futuristic-gas-station-754a1aa98e284c5c939d180b4cf2dccc)» de [Cazario](https://sketchfab.com/Cazario) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Road / Highway](https://sketchfab.com/3d-models/road-highway-ffd36f67b0c8476eac5788244158394c)» de [ROY](https://sketchfab.com/roy.gearloft.in) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Road Cone](https://sketchfab.com/3d-models/road-cone-5af910bc03e54238a4e1f8150eee9d17)» de [OZU](https://sketchfab.com/ozukawa) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Roadblock](https://sketchfab.com/3d-models/roadblock-cf4cc4280ebb4ab6979f2dac248a436d)» de [MysteryPancake](https://sketchfab.com/mysterypancake) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Steven Universe: The Space Race (VR)](https://sketchfab.com/3d-models/steven-universe-the-space-race-vr-476418e027df4881ac7787f8a739ebf7)» de [ASideOfChidori](https://sketchfab.com/asideofchidori) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es) · solo uso no comercial
- «[Stranger things room](https://sketchfab.com/3d-models/stranger-things-room-e1366c1e740143df9baf63b2704272b6)» de [daniilzaharov871](https://sketchfab.com/daniilzaharov871) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Sun](https://sketchfab.com/3d-models/sun-9ef1c68fbb944147bcfcc891d3912645)» de [SebastianSosnowski](https://sketchfab.com/SebastianSosnowski) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[The Water Shrine](https://sketchfab.com/3d-models/the-water-shrine-9d4cbdea31814a909acc34e0f2236b32)» de [daydev](https://sketchfab.com/daydev) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Torii Gate](https://sketchfab.com/3d-models/torii-gate-25431296891c471a818dd1fcc93434ad)» de [Elite Big Speakerman](https://sketchfab.com/EvesStudio2008) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Truck](https://sketchfab.com/3d-models/truck-eda924f23ba04cd5b1e5160abf2320fa)» de [ROY](https://sketchfab.com/roy.gearloft.in) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)
- «[Vending Machine](https://sketchfab.com/3d-models/vending-machine-d62a741a00e04d84bc45b6ccb039cf8a)» de [RackRibs](https://sketchfab.com/RackRibs) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es)

Modelos y animaciones del propio proyecto (generados con Meshy AI y adaptados): `models/anim_cojera.glb`, `models/avatar_chica.glb`, `models/avatar_chico.glb`, `models/avatar_neutro.glb`, `models/avatar_profe.glb`.

_Algunos modelos representan personajes, objetos u obras protegidas (Los Simpson, Hora de Aventuras, Stranger Things, Blade Runner, Steven Universe, el meme de Pepe…). Sus marcas y personajes pertenecen a sus titulares; estos modelos son creaciones de fans publicadas en Sketchfab por sus autores y aquí se usan con fines exclusivamente educativos y sin ánimo de lucro._
<!-- /creditos-modelos -->
