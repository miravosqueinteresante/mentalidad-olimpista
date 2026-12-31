# Investigación de frases — Mentalidad Olimpista

- **Fecha de verificación:** 30/12/2026
- **Archivo de datos:** `data/quotes.json`
- **Especificación:** `docs/superpowers/specs/2026-12-30-mentalidad-olimpista-design.md` (§ 5.1)

## Resumen

- **49 frases** verificadas de **18 autores** distintos, distribuidas en **27 URLs** de **10 medios**.
- Por rol (frases): **27 de jugadores**, **7 de técnicos** y **15 de dirigentes**.
- Cobertura: voces de las tres Copas Libertadores (1979, 1990 y 2002) y del ciclo actual (2024–2026).
- Fuentes publicadas entre el **27/07/2009** y el **24/11/2026**.
- Las 38 frases originales tienen `verifiedAt: "2026-12-30"` y las 11 agregadas el 31/12/2026, `verifiedAt: "2026-12-31"`; todas con URL `http`/`https` comprobada.
- Se superan ambos objetivos de lanzamiento de la especificación: mínimo aceptable (20 frases / 10 autores) y meta de lanzamiento (30 frases / 15 autores).

## Metodología

1. **Prospección:** se buscaron declaraciones de referentes de Olimpia en medios paraguayos e internacionales, priorizando notas de prensa con texto completo y acceso abierto.
2. **Verificación en fuente:** se abrió cada nota enlazada y se comprobó que la frase apareciera textualmente y estuviera atribuida de forma explícita a la persona indicada. No se incluyeron paráfrasis, frases de hinchas ni atribuciones indirectas sin respaldo textual.
3. **Transcripción:** se conservó el texto exacto de la fuente. Solo se normalizaron comillas tipográficas y espacios de formato (saltos de línea, espacios múltiples), sin alterar palabras ni puntuación interna; las omisiones se marcan con `[...]`. No se corrigieron en silencio errores, titubeos ni variantes gramaticales del original: cuando son relevantes, se documentan en `notes`.
4. **Campos:** `year` es el año de la declaración (no necesariamente el del hecho recordado); `publishedAt` es la fecha de publicación de la nota; `verifiedAt` es la fecha de verificación. `text` no supera los 280 caracteres y `context` los 140.
5. **Selección:** se eligieron frases legibles y pertinentes para la mentalidad competitiva, la identidad del club o la memoria de las copas. Una misma nota puede aportar varias frases si están claramente delimitadas.
6. **Control:** se validó el JSON con Node (esquema, IDs únicos, roles, longitudes, años, URLs y `verifiedAt`). Además, se comprobó que las 49 citas aparecieran en la página enlazada: 47 mediante comparación automática de texto sobre el HTML (incluidas las 11 de la ampliación del 31/12/2026) y las 2 restantes (ESPN Deportes) mediante lectura directa, ya que ese sitio responde a clientes automatizados con una página de verificación.
7. **Orden estable:** el orden actual de `data/quotes.json` queda como base. Según la regla append-only de la especificación (§ 5.3), las frases nuevas deben agregarse al final, sin insertar ni reordenar entradas existentes.

## Fuentes

| Ref. | Medio | Nota | Fecha | URL |
|---|---|---|---|---|
| S01 | La Nación (Paraguay) | Luis Cubilla fue un ganador incurable | 2026-01-17 | <https://lanacion.com.py/la-nacion-del-finde/2026/01/17/luis-cubilla-fue-un-ganador-incurable> |
| S02 | Versus | "La gloria no tiene precio": La frase que inmortalizó Osvaldo Domínguez Dibb | 2024-02-02 | <https://www.versus.com.py/versus/2024/02/02/la-gloria-no-tiene-precio-la-frase-que-inmortalizo-osvaldo-dominguez-dibb> |
| S03 | ABC Color | Osvaldo Domínguez Dibb: “Ese día marcamos la gloria eterna para Olimpia” | 2021-07-27 | <https://www.abc.com.py/deportes/futbol/olimpia/2021/07/27/osvaldo-dominguez-dibb-ese-dia-marcamos-la-gloria-eterna-para-olimpia> |
| S04 | D10 | Ricardo Tavarelli y el “día memorable” en la Libertadores 2002 | 2025-07-31 | <https://d10.ultimahora.com/ricardo-tavarelli-y-el-dia-memorable-en-la-libertadores-2002> |
| S05 | Última Hora | La primera Copa Libertadores del Olimpia en un podcast de ÚH | 2022-07-27 | <https://www.ultimahora.com/la-primera-copa-libertadores-delolimpia-un-podcast-uh-n3014646> |
| S06 | Última Hora | El único hexacampeón | 2021-01-09 | <https://www.ultimahora.com/el-unico-hexacampeon-n2922185> |
| S07 | ABC Color | Para Uno, el imán que lo unió con la gloria | 2020-04-09 | <https://www.abc.com.py/edicion-impresa/deportes/2020/04/09/para-uno-el-iman-que-lo-unio-con-la-gloria> |
| S08 | D10 | 45 años de ser campeones del mundo | 2025-03-02 | <https://d10.ultimahora.com/45-anos-de-ser-campeones-del-mundo> |
| S09 | Última Hora | Celebración olimpista: 30 años de la primera hazaña | 2009-07-27 | <https://www.ultimahora.com/celebracion-olimpista-30-anos-la-primera-hazana-n241351> |
| S10 | D10 | El emotivo reencuentro de los campeones franjeados | 2017-08-01 | <https://d10.ultimahora.com/emotivo-reencuentro-los-campeones-america-del-2002-n2390389> |
| S11 | Goal.com | La historia de cómo Nery Pumpido llegó a Olimpia para ser campeón de América | 2020-07-31 | <https://www.goal.com/es/noticias/la-historia-de-como-nery-pumpido-llego-a-olimpia-para-ser-campeon-de-america/wssg18zcq1g31tucnyoxppp1h> |
| S12 | D10 | Julio Cáceres, entre el amor y el agradecimiento infinito al Olimpia | 2026-05-19 | <https://d10.ultimahora.com/julio-caceres-entre-el-amor-y-el-agradecimiento-infinito-al-olimpia> |
| S13 | ABC Color | Pablo Sánchez: “Un equipo copero como Olimpia tiene que mostrar credenciales” | 2026-05-19 | <https://www.abc.com.py/deportes/futbol/olimpia/2026/05/19/pablo-sanchez-un-equipo-copero-como-olimpia-tiene-que-mostrar-credenciales> |
| S14 | ABC Color | Rodrigo Nogués: “Vamos a dar vuelta esto, les prometo” | 2026-01-01 | <https://www.abc.com.py/deportes/futbol/olimpia/2026/01/01/rodrigo-nogues-vamos-a-dar-vuelta-esto-les-prometo> |
| S15 | ABC Color | Richard Ortiz: “Siempre voy a dejar todo por esta camiseta” | 2026-11-22 | <https://www.abc.com.py/deportes/futbol/olimpia/2026/11/22/richard-ortiz-siempre-voy-a-dejar-todo-por-esta-camiseta> |
| S16 | D10 | Gastón Olveira: “Mi deseo es retirarme en Olimpia” | 2026-11-24 | <https://d10.ultimahora.com/gaston-olveira-mi-deseo-es-retirarme-en-olimpia> |
| S17 | ESPN Deportes | Alejandro Silva: "Olimpia siempre ocupará un lugar especial en mi vida" | 2026-06-05 | <https://espndeportes.espn.com/futbol/paraguay/nota/_/id/16799920/alejandro-silva-olimpia-carta-despedida-mensaje-emotivo> |

## Corpus por autor

#### Luis Cubilla (tecnico — DT (1979, 1990)) — 1 frase

- `cubilla-1979-campeones-locales` (1979; S01): «Ustedes ya son campeones locales, por eso yo vengo a ganar la Copa Libertadores.» _Nota:_ La Nación la califica como «su icónica frase». Última Hora (27/07/2009) registra una versión resumida: «Vengo a ganar la Libertadores».

#### Osvaldo Domínguez Dibb (dirigente — Presidente (1976-1990, 1996-2004)) — 5 frases

- `odd-1979-gloria-no-tiene-precio` (1979; S02): «La gloria no tiene precio.» _Nota:_ El artículo la presenta como frase inmortalizada surgida en la previa de la final de 1979 y como ratificación posterior de la anécdota.
- `odd-2021-gloria-eterna` (2021; S03): «Ese día marcamos la gloria eterna para Olimpia [...] Fue apasionante todo el proceso. El logro de la Copa Libertadores fue dar el paso a la gloria eterna, porque ahí logramos la Interamericana y la Intercontinental.» _Nota:_ La pausa original «(...)» se normalizó como «[...]».
- `odd-2021-mi-pais-no-necesita-dinero` (2021; S03): «Le dije mi país no necesita dinero, necesita gloria deportiva.» _Nota:_ ABC Color publica la réplica sin comillas internas. Versus (02/02/2024) la cita así: «Le dije, 'mi país no necesita dinero, necesita gloria deportiva'».
- `odd-2021-lagrimas-por-la-gloria-eterna` (2021; S03): «A algunos jugadores se les cayeron las lágrimas de los ojos porque buscábamos la gloria eterna para la satisfacción de todo el pueblo paraguayo.»
- `odd-2021-todos-los-detalles` (2021; S03): «Era difícil de ganar. Todos los detalles había que cuidar.» _Nota:_ La cita sigue a «trabajo psicológico, táctico, técnico de todo el grupo, ya sea presidente, cuerpo técnico y jugadores».

#### Ricardo Tavarelli (jugador — 2002) — 2 frases

- `tavarelli-2025-dia-memorable` (2025; S04): «Fue un día memorable por el hecho de que conseguimos algo muy difícil en aquel entonces.»
- `tavarelli-2025-grandes-jugadores` (2025; S04): «Siempre hubo grandes jugadores que pasaron por Olimpia, pero no tuvieron esa suerte. Eso nos hace que quedemos en la historia y es muy lindo.»

#### Luis Torres (jugador — 1979) — 1 frase

- `torres-2022-cubilla-cambio-la-mentalidad` (2022; S05): «A Luis Cubilla le debemos muchas cosas, a él y a su equipo. Él vino a cambiar totalmente la mentalidad del fútbol paraguayo.» _Nota:_ La cita destacada del artículo escribe «fútbol»; el cuerpo de la nota, «futbol».

#### Carlos Kiese (jugador — 1979) — 2 frases

- `kiese-2022-partidos-eran-una-final` (2022; S05): «Para nosotros esos partidos eran una final, y nos fuimos preparando porque esa era la mentalidad. El objetivo era ganar la copa.» _Nota:_ Se usa la cita destacada del artículo. El cuerpo de la nota la desarrolla: «... y nos fuimos preparando de esa manera porque esa era la mentalidad».
- `kiese-2022-frio-en-europa` (2022; S05): «Fue una experiencia fantástica ir ahí a Europa; entrenar en el frío no era fácil, porque no teníamos la ropa adecuada para hacer ese tipo de entrenamiento, pero nos adaptábamos.»

#### Jorge Guasch (jugador — 1979, 1990) — 2 frases

- `guasch-2021-marcamos-epoca` (2021; S06): «Marcamos época en esos años.»
- `guasch-2021-jerarquia-en-el-alargue` (2021; S06): «El equipo se portó fenomenal, marcó su jerarquía en el alargue aquella vez.»

#### Adriano Samaniego (jugador — 1990) — 2 frases

- `samaniego-2020-copa-libertadores-y-goleador` (2020; S07): «Tengo ocho títulos locales con Olimpia. Antes, eran campeonatos anuales y no dos torneos como hoy. A nivel internacional, tengo la Copa Libertadores de 1990. Soy el único paraguayo en ser goleador de ese prestigioso torneo y campeón a la vez.»
- `samaniego-2020-caracter-ganador` (2020; S07): «En Olimpia ya se agarraba en serio las cosas; nadie quería perder. Por eso también me formé con un carácter ganador; no quiero perder partidos.»

#### Ever Hugo Almeida (jugador — 1979, 1990) — 3 frases

- `almeida-2025-esfuerzo-y-disciplina` (2025; S08): «[...] con un grupo de jugadores que queríamos ganar todo y lo conseguimos en base de mucho esfuerzo y disciplina; con una dirigencia y cuerpo técnico que sabían lo que hacían.» _Nota:_ La cita original empieza «Como decimos los viejitos: ‘Parece que fue ayer’ y hace tanto tiempo...»; se omite ese inicio con «[...]».
- `almeida-2025-ganamos-todo` (2025; S08): «Ese año fue el año que Olimpia ganó todo, todo lo que se le presentó.»
- `almeida-2009-nadie-creia` (2009; S09): «Nadie creía, ni nosotros creíamos que podíamos llegar.» _Nota:_ El mismo artículo abre con otra frase suya: «Ni nosotros mismos lo creímos».

#### Julio César Enciso (jugador — 2002) — 1 frase

- `enciso-2017-capitan-y-agradecimiento` (2017; S10): «Me tocó la oportunidad de ser capitán de ese equipo, eso es un honor y un orgullo. Soy muy agradecido a mucha gente del club Olimpia, especialmente al presidente Domínguez Dibb.»

#### Mauro Caballero (jugador — 2002) — 1 frase

- `caballero-2017-caminata-interminable` (2017; S10): «Fue una caminata interminable en ese momento de ir a patear el penal. Que se mueva la red era lo que más quería en ese momento, aunque Choco Franco no quería que meta, así le tocaba patear el último y definir la tanda, así como en semifinales ante Gremio.»

#### Nery Pumpido (tecnico — DT (2002)) — 1 frase

- `pumpido-2020-primer-tecnico-argentino` (2020; S11): «Fui el primer técnico argentino en ganar la Libertadores con un equipo del exterior. Luego la ganó el Patón Bauza con Liga de Quito.»

#### Julio César Cáceres (jugador — 2000-2022) — 4 frases

- `caceres-2026-club-donde-naci` (2026; S12): «Prácticamente, es el club [...] donde nací y me formé. Yo me sacrifiqué para tener esa oportunidad, y la tuve con grandes futbolistas históricos del club, (que me enseñaron) el significado que tiene el club, que ha ganado prácticamente todo en nuestro fútbol.» _Nota:_ El original dice «el club en el donde nací»; se omitió «en el» mediante «[...]». Se clasifica como jugador por su etapa en el plantel, aunque también dirigió a Olimpia.
- `caceres-2026-nunca-nos-achicamos` (2026; S12): «Se formó un grupo muy importante. Déficit íbamos a tener muchos, pero a la hora de competir era único. Se entregaba por el grupo, por la camiseta. Nunca pensamos en achicarnos, nunca nos sentíamos chicos, éramos grandes con la camiseta.» _Nota:_ Se conserva la transcripción oral del original: «Déficit íbamos a tener muchos».
- `caceres-2026-escuela-odd` (2026; S12): «El agradecimiento al presidente, que aparte de ganar todo, nos inculcó la forma de encarar, cómo era el pensamiento del club. Por eso, el Olimpia ha ganado muchas cosas, hay una escuela que no debería terminar nunca, es de la raíz del club.»
- `caceres-2026-palabras-de-odd` (2026; S12): «Osvaldo siempre nos incentivó también con palabras, te hacía creer lo que buscaba el club, que nosotros teníamos que tener historia grande en el club.»

#### Pablo “Vitamina” Sánchez (tecnico — DT (2026)) — 2 frases

- `sanchez-2026-mostrar-credenciales` (2026; S13): «La idea es, básicamente, que no nos vuelva a pasar lo mismo y en nuestra cancha, con nuestra gente, en nuestro país; un equipo copero como Olimpia tiene que mostrar credenciales, ya nos tocó trastabillar.» _Nota:_ La nota titula con la cláusula «Un equipo copero como Olimpia tiene que mostrar credenciales»; se cita la oración completa del cuerpo.
- `sanchez-2026-salir-a-ganar` (2026; S13): «Vamos a salir a ganar el partido, sin ninguna duda, tomando, obviamente, las precauciones lógicas porque tampoco nos vamos a regalar, pero nuestra idea va a ser ganar el partido, sin ninguna duda.»

#### Rodrigo “Coto” Nogués (dirigente — Presidente (desde 2024)) — 2 frases

- `nogues-2026-vamos-a-dar-vuelta-esto` (2026; S14): «Vamos a dar vuelta esto. Les prometo. ¡Se nos viene un gran año, olimpistas! Tenemos que estar todos juntos y creer, que así se escribe la historia. Vamos por todo.» _Nota:_ Se omite la exclamación inicial «¡Vamos Olimpia, carajo!»; lo citado continúa desde la oración siguiente. ABC transcribe «olimpistas» y «todo» en minúscula; la tarjeta insertada del tuit muestra «Olimpistas» y «TODO».
- `nogues-2026-te-amo-olimpia` (2026; S14): «Te amo Olimpia, Te amo más que a nada. Como me enseñó mi viejo, como me enseñaron mis tíos, como lo compartimos con mis amigos. Vamos a dar todo para que el 2026 sea histórico para todos a los que la Franja Negra nos cruza el alma.» _Nota:_ ABC escribe «Te amo» con mayúscula en la primera frase; la tarjeta insertada del tuit dice «te amo».

#### Richard Ortiz (jugador — Actual) — 4 frases

- `ortiz-2026-dejar-todo-por-la-camiseta` (2026; S15): «Siempre voy a dejar todo por esta camiseta.» _Nota:_ Da título a la nota; en el cuerpo aparece al final de una respuesta más extensa sobre su regreso tras una lesión: «... como dije, siempre voy a dejar todo por esta camiseta».
- `ortiz-2026-trabajaba-en-silencio` (2026; S15): «Pasaban y se decían muchas cosas, pero nunca yo respondí; obviamente, trabajaba en silencio para poder demostrar que ellos estaban equivocados y, bueno, yo estoy tranquilo en el sentido porque siempre di todo de mí y voy a dar todo hasta donde se pueda.»
- `ortiz-2026-autocritica-y-trabajo` (2026; S15): «Obviamente uno tiene que aceptar también la crítica cuando no está bien la cosa y obviamente, no le vamos a dar el gusto a toda la gente, pero uno tiene que tener siempre autocrítica y trabajar en silencio y, bueno, este es el fruto de cada trabajo que siempre he hecho.»
- `ortiz-2026-este-club-te-exige` (2026; S15): «Este club te exige siempre cada partido, así que yo creo que vamos a estar a la altura y, obviamente, este te da un plus otra vez para estar más a punta de pie.»

#### Gastón Olveira (jugador — Actual) — 3 frases

- `olveira-2026-anio-para-toda-la-vida` (2026; S16): «Estoy feliz y orgulloso por representar a un país que quiero mucho. Haciendo un balance rápido ha sido un año muy bueno por todo lo que he vivido con Olimpia y la Selección Paraguaya en el Mundial, me va a quedar marcado para toda la vida.»
- `olveira-2026-gran-familia-en-olimpia` (2026; S16): «No me imaginaba lograr tanto, uno trabaja para eso. Todo lo que he vivido es en parte gracias a la gran familia que hemos sido en Olimpia.»
- `olveira-2026-retirarme-en-olimpia` (2026; S16): «Estoy enfocado en Olimpia, planificando un poco lo que será el 2027. Si me preguntás hoy, me retiro en Olimpia. Hay muchas cosas que hacen que quiera quedarme toda la vida acá.»

#### Alejandro Silva (jugador — 2012-2026) — 2 frases

- `silva-2026-este-club-era-mi-casa` (2026; S17): «Llegué a Olimpia en 2012 siendo un pibe con muchos sueños e ilusiones. [...] siempre sentí que este club era mi casa.» _Nota:_ Cita comprimida con «[...]»: en el original «siempre sentí...» va en minúscula tras una coma, dentro de la misma frase. La nota es de EFE reproducida por ESPN Deportes.
- `silva-2026-no-es-un-adios` (2026; S17): «No es un adiós, es un hasta pronto. Olimpia siempre ocupará un lugar especial en mi vida y en la de mi familia. ¡Gracias por todo, Decano!»

## Decisiones de exclusión

- **José Luis Chilavert:** no se incluyó. No fue jugador de Olimpia ni integró el plantel campeón de 1990; las afirmaciones que lo asocian a esa gesta no resisten verificación. La mención exploratoria de la especificación no se tomó como hecho.
- **Carlos Gamarra:** no se incluyó como campeón de 1990. No se confirmó con fuente primaria su pertenencia a ese plantel ni se halló una cita olimpista sólida.
- **Raúl Vicente Amarilla:** excluido provisionalmente. La única cita detectada («La gente tiene que estar tranquila, este plantel se hizo para ganar») circula en publicaciones oficiales del club en TikTok/Instagram; no se localizó una nota de prensa o fuente textual accesible que permitiera verificar texto y contexto sin depender de una red social. Queda como candidato para una próxima ronda.
- **Romerito:** excluido en esta ronda. No se localizó una cita suya específicamente olimpista con fuente accesible y texto completo; la entrevista de EFE/Swissinfo localizada contenía una declaración sobre Paraguay que no era una cita olimpista pertinente.
- **Redes sociales y contenido de hinchas:** no se usaron como fuente final. Se priorizaron notas de prensa con texto completo y enlace abierto; las tarjetas de X insertadas en notas de ABC Color se tomaron solo como contraste, no como fuente principal.

## Errores de fuente, variantes y criterios de edición

- **Tavarelli (D10, 2025):** la nota escribe «el mudo no es poca cosa» (probable errata por «mundo»). La frase elegida omite esa oración; no se corrigió el original y la rareza queda documentada aquí.
- **Cáceres (D10, 2026):** el original dice «el club en el donde nací»; se omitió «en el» mediante `[...]`. En otra frase se conserva literalmente «Déficit íbamos a tener muchos», propia de la transcripción oral.
- **Torres y Kiese (Última Hora, 2022):** las citas destacadas difieren levemente del cuerpo de la nota («fútbol»/«futbol»; «porque esa era la mentalidad»/«de esa manera porque esa era la mentalidad»). Se usaron las citas destacadas y se registraron las variantes en `notes`.
- **Nogués (ABC Color, 2026):** el cuerpo de ABC escribe «Te amo» con mayúscula y «olimpistas»/«todo» en minúscula; la tarjeta insertada del tuit muestra «te amo», «Olimpistas» y «TODO». Las frases siguen el texto de ABC y las notas aclaran la diferencia. En la primera se omitió la exclamación inicial «¡Vamos Olimpia, carajo!» en un límite de oración.
- **Almeida (D10, 2025):** la cita comienza a mitad de una oración; se antepuso `[...]` y se conservó la minúscula inicial de «con», sin capitalizar silenciosamente.
- **Silva (ESPN Deportes/EFE, 2026):** la oración original es muy extensa; se comprimió con `[...]` y se mantuvo «siempre» en minúscula. La fuente contiene la errata «transpire», que no forma parte de las frases seleccionadas.
- **Ortiz (ABC Color, 2026):** la frase «Siempre voy a dejar todo por esta camiseta» es el título de la nota; en el cuerpo aparece en minúscula al final de una oración más larga. Se usa la versión del título y se aclara en `notes`.
- **Osvaldo Domínguez Dibb (ABC Color, 2021):** la pausa original «(...)» se normalizó como `[...]`; para la réplica sobre la oferta de Boca se usa la versión de ABC Color y se consigna la variante de Versus.
- **«La gloria no tiene precio» (ODD):** Versus la presenta como frase surgida en la previa de la final de 1979 y señala que ODD ratificó luego la anécdota con esa frase. Se mantiene `year: 1979` según la atribución de la fuente y se deja constancia en `notes`.
- **Años de presidencia de ODD:** hay discrepancia entre fuentes. La historia oficial del club registra «Enero 1976: llega ODD a la presidencia»; La Nación, El País y Portal Guaraní consignan 1976–1990 y 1996–2004; CONMEBOL e IUSPORT consignan 1974–1990 y 1995–2004. Se usó 1976–1990 / 1996–2004 en `author.era`, que no forma parte de la cita.
- **Roles duales:** Almeida y Cáceres figuran como `jugador` por las etapas aludidas, aunque también dirigieron a Olimpia. Cáceres tiene la aclaración en la primera de sus frases; su era `2000-2022` se respalda en la nota de D10, que lo sitúa debutando en Primera en 2000 y cerrando su carrera dos décadas después.
- **Fechas de publicación:** se usa la fecha visible en la nota (hora local). Por ejemplo, la nota de Guasch (S06) muestra «Enero 9, 2021 11:00 p. m.», aunque su metadato UTC sea `2021-01-10T02:00:00`.

## Ampliación 2026-12-31: Cubilla, ODD y Recanate

Segunda ronda de investigación (31/12/2026), pedida para reforzar tres voces: **Luis Cubilla** (1 → 4 frases), **Osvaldo Domínguez Dibb** (5 → 7) y **Marcelo Recanate** (voz nueva, 6 frases). Se agregaron **11 frases al final** de `data/quotes.json` (regla append-only, sin tocar ni reordenar las 38 anteriores). Cada una se verificó el 31/12/2026 (`verifiedAt: "2026-12-31"`): HTTP 200 y coincidencia exacta del texto en el HTML de la fuente enlazada.

| ID | Autor | Frase | Año | Fuente |
|---|---|---|---|---|
| `cubilla-universidad-del-pobre` | Luis Cubilla | «La universidad del pobre es el fútbol.» | — | D10, 29/03/2020 |
| `cubilla-piso-mi-palabra` | Luis Cubilla | «Piso mi palabra, esto queda entre nosotros, que nadie se entere que vine a buscarte.» | — | D10, 10/03/2013 |
| `cubilla-brillante-futuro` | Luis Cubilla | «Veo en su hijo un brillante futuro, lo vamos a llevar de a poco.» | 1997 | D10, 10/03/2013 |
| `odd-2017-hambre-de-gloria` | Osvaldo Domínguez Dibb | «En Olimpia uno tiene que tener hambre de gloria.» | 2017 | Crónica, 15/11/2017 |
| `odd-ni-aun-vencido` | Osvaldo Domínguez Dibb | «Ni aún vencido te sientas vencido.» | 2021 | Última Hora, 27/05/2021 |
| `recanate-2012-mas-que-la-seleccion` | Marcelo Recanate | «Olimpia va a ser respetado. Olimpia es más que la selección paraguaya.» | 2012 | D10, 02/06/2012 |
| `recanate-cuatro-millones` | Marcelo Recanate | «Estoy seguro que tiene cuatro millones, entre el país y afuera.» | 2016 | ABC Color, 02/12/2016 |
| `recanate-olimpia-necesita-paz` | Marcelo Recanate | «Olimpia va a salir adelante. El club necesita paz y salir adelante.» | 2022 | Unicanal, 24/08/2022 |
| `recanate-nino-lloraba` | Marcelo Recanate | «Cuando era niño y veía que Olimpia perdía ante Cerro, me ponía a llorar.» | 2019 | Versus, 15/04/2019 |
| `recanate-espalda-para-aguantar` | Marcelo Recanate | «En Olimpia tenes que tener la espalda para aguantar que te silben.» | 2024 | Radio Monumental 1080 AM (Moopio), 28/02/2024 |
| `recanate-defendi-al-club` | Marcelo Recanate | «Yo defendí los intereses del club Olimpia era mi función como presidente, nada más.» | 2020 | Crónica, 11/04/2020 |

### Fuentes nuevas

| Medio | Nota | Fecha | URL |
|---|---|---|---|
| D10 | Las anécdotas de Luis Cubilla: su fobia, la noche del miedo y su frase de cabecera | 2020-03-29 | <https://d10.ultimahora.com/las-anecdotas-luis-cubilla-su-fobia-la-noche-del-miedo-y-su-frase-cabecera-n2877451> |
| D10 | Enseñanzas de un maestro | 2013-03-10 | <https://d10.ultimahora.com/ensenanzas-un-maestro-n1779370> |
| Crónica | “No juegan a ganar” | 2017-11-15 | <https://www.cronica.com.py/2017/11/15/no-juegan-ganar/> |
| Última Hora | ODD: “Me hace recordar al Olimpia de mi época” | 2021-05-27 | <https://www.ultimahora.com/odd-me-hace-recordar-al-olimpia-mi-epoca-n2942994> |
| D10 | Plazo hasta el domingo | 2012-06-02 | <https://d10.ultimahora.com/plazo-el-domingo-n1767390> |
| ABC Color | Recanate: “Somos cuatro millones más IVA” | 2016-12-02 | <https://www.abc.com.py/deportes/futbol/somos-cuatro-millones-mas-iva-1543408.html> |
| Unicanal | Marcelo Recanate: “Olimpia necesita paz” | 2022-08-24 | <https://www.unicanal.com.py/deportes/olimpia-marcelo-recanate/> |
| Versus | Volvió Recanate y habló del superclásico | 2019-04-15 | <https://www.vssports.com.py/versus/2019/04/15/volvio-recanate-hablo-superclasico> |
| Radio Monumental 1080 AM (Moopio) | Marcelo Recanate habló del “Mundo Olimpia” en Fútbol a lo Grande | 2024-02-28 | <https://www.moopio.com/marcelo-recanate-hablo-del-mundo-olimpia-en-futbol-a-lo-grande-radio-monumental-1080-am.html> |
| Crónica | Ganó enemigos por amor a su querido Olimpia | 2020-04-11 | <https://www.cronica.com.py/2020/04/11/gano-enemigos-amor-querido-olimpia/> |

### Criterios y notas de esta ampliación

- **Recanate (nueva voz):** expresidente de Olimpia; `author.era` = «Presidente (2010-2013)» según ABC Color (2021), que lo llama «exmandatario del Decano entre 2010 y 2013». Se eligieron frases sobre identidad, exigencia y sentimiento por el club. Se excluyeron deliberadamente sus declaraciones soeces, amenazas y polémicas personales (p. ej. la conferencia de prensa de noviembre de 2012 o los insultos a dirigentes rivales) por no ser aptas para el tono de la app.
- **Cubilla:** «La universidad del pobre es el fútbol» es su «frase de cabecera» según D10. «Piso mi palabra…» y «Veo en su hijo un brillante futuro…» son recuerdos de terceros (Gabriel González y Aproniano Santa Cruz, padre de Roque) publicados por D10 en 2013; se documenta en `notes`. La variante «Vengo a ser campeón de América» (D10, 2020) no se agregó como ficha aparte para no duplicar la icónica frase de la presentación de 1979 que ya está en el corpus; queda registrada aquí.
- **ODD:** «En Olimpia uno tiene que tener hambre de gloria» (Crónica, 2017) y «Ni aún vencido te sientas vencido» (Última Hora, 2021; también citada por CONMEBOL en 2024 entre las frases que acuñó). Se excluyeron sus declaraciones de 2008 contra la hinchada y el plantel y las referidas a la «rosca» dirigencial por su tono polémico.
- **Recanate, «Olimpia es más que la selección»:** D10 (02/06/2012) registra la cita completa («Olimpia va a ser respetado. Olimpia es más que la selección paraguaya»); El Observador (Uruguay, 24/09/2012) la resume como «Olimpia es más que la selección». Se usa D10 como fuente principal.
- **Grafías originales:** se conservan «tenes» (sin tilde) en la frase de Recanate sobre la espalda y la ausencia de coma entre «Olimpia» y «era» en la cita de Crónica (2020); ambas se aclaran en `notes`.
- **Años:** `year` es el año de la declaración publicada. Para «La universidad del pobre es el fútbol», «Piso mi palabra…» y «Ni aún vencido…» se usa `null` o el año de la nota según corresponda: la primera y la segunda no tienen fecha propia en la fuente; la de ODD se fecha en 2021, año en que la pronunció según Última Hora.

## Limitaciones

- La selección no es un censo exhaustivo de todas las declaraciones de referentes de Olimpia; es una base curada para el lanzamiento. Quedan voces históricas y actuales por incorporar en futuras rondas (por ejemplo, Amarilla y Romerito, entre otros).
- Las citas dependen de la transcripción periodística de declaraciones orales. Se preservó el texto publicado, incluidas sus irregularidades, y se documentaron las variantes relevantes.
- Las páginas enlazadas pueden cambiar, paywallizarse o reordenarse con el tiempo. La verificación corresponde al 30/12/2026 (lote original) y al 31/12/2026 (ampliación de Cubilla, ODD y Recanate).
- Las frases de 2026 provienen de medios que siguen actualizando sus sitios; si alguna nota se modifica, conviene revisar `notes` y volver a contrastar la fuente antes de cambiar el texto.

## Validación

- `JSON.parse` correcto; el archivo es un arreglo UTF-8 con sangría de 2 espacios.
- 49 elementos, 18 autores distintos, 27 URLs únicas y 10 medios.
- IDs únicos en kebab-case; sin textos duplicados; roles dentro de `jugador` / `tecnico` / `dirigente`.
- Longitudes máximas: `text` = 270 caracteres, `context` = 108 caracteres.
- Todas las entradas tienen `year` entero o `null`, `source.url` http/https y `verifiedAt` (38 con `2026-12-30`, 11 con `2026-12-31`).
- Se comprobó la presencia textual de las 38 citas en las fuentes enlazadas (36 por comparación automática y 2 de ESPN Deportes por lectura directa).
