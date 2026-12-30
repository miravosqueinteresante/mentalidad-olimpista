# Investigación de jugadores — Mentalidad Olimpista v0.1.0

Fecha de verificación: **2026-12-30**. Investigación hecha directamente por el asistente (los subagentes de investigación fallaron por límite de uso de modelos gratuitos y se reemplazaron por investigación propia con `websearch`/`webfetch`).

## Resumen

- **Jugadores:** 70 (mínimo de lanzamiento: 55) — 23 del plantel campeón 1979, 22 del de 1990 y 27 del de 2002. Ever Almeida y Jorge Guasch integran dos planteles cada uno y están cargados una sola vez con ambos tags.
- **Palabras elegibles (wordleWord no null):** 67 (mínimo: 40).
- **Largos distintos:** 4, 5, 6, 7, 8, 9, 10, 11, 12 (mínimo: 4). Distribución: 4 letras: 4 · 5 letras: 4 · 6 letras: 13 · 7 letras: 12 · 8 letras: 17 · 9 letras: 7 · 10 letras: 2 · 11 letras: 3 · 12 letras: 5.
- **Sin relleno:** no se agregó ningún jugador para llegar a los pisos. Los que no tienen un nombre de fútbol utilizable como palabra única quedaron con `wordleWord: null` y fuera del pozo del juego (siguen en la base y en «Fuentes»).

## Metodología

1. Se relevaron los planteles campeones de la Copa Libertadores de 1979, 1990 y 2002 cruzando varias fuentes independientes: la historia oficial del Club Olimpia (alineaciones de las finales), BDFA (plantel campeón 2002), 7a0 (planteles de la Copa), Transfermarkt (plantel 1990), Wikipedia (temporada 1979 y alineaciones de la Copa Intercontinental), CONMEBOL (Copa Intercontinental 1979), Última Hora y ABC Color (finales de 1979 y 1990), Ahendu (final de 1990) e Imortais do Futebol (planteles 1988-1991 y 2002-2003).
2. Cada jugador tiene al menos una fuente enlazada y al menos una fuente que menciona su pertenencia al plantel. Los que solo aparecen en una fuente más débil (blog o base de datos de simulación) llevan además una segunda fuente cuando existe.
3. **Convención de `from`/`to`:** documentan los años de las copas en las que el jugador integra el plantel campeón (p. ej. 1979–1979 significa «documentado en el plantel campeón 1979»; Almeida y Guasch 1979–1990). No pretenden ser una biografía completa de sus años en el club; la app los muestra como época y, si coinciden, un solo año.
4. **Palabras del juego:** se usó el nombre de fútbol más reconocible en una sola palabra (sin tildes ni Ñ, 4–12 letras). Cuando el nombre natural choca con otro jugador se eligió una variante reconocible (nombre + apellido sin espacios o nombre de pila característico): p. ej. `JUANRAMIREZ` / `MARIOCESAR`, `JULIOCACERES` / `VIRGINIO`, `BENITEZ` (Miguel Ángel) / `PEDROBENITEZ` (Pedro Juan), `JARAHEYN` / `JUANJARA`, `ADRIANO` / `SAMANIEGO`, `NERIFRANCO` / `FRANCO`, `CABALLERO` (Mauro) porque Ever Caballero quedó con `null`, `AMARILLA` (Raúl Vicente) porque Alfredo Amarilla quedó con `null`, `GONZALEZ` (Gabriel) porque Tomás González quedó con `null`. Los apellidos compuestos que superaban 12 letras quedaron con `null` en lugar de recortarse.

## Plantel campeón 1979 (23 jugadores)

| Nombre | Nombre de fútbol | Puesto | Nacionalidad | Palabra | Fuentes |
| --- | --- | --- | --- | --- | --- |
| Éver Hugo Almeida | Ever Almeida | arquero | Uruguay | ALMEIDA | Club Olimpia (web oficial), 7a0, 7a0, Última Hora |
| Rubén Jiménez | Rubén Jiménez | defensor | Paraguay | JIMENEZ | Club Olimpia (web oficial), 7a0, Última Hora |
| Alicio Solalinde | Alicio Solalinde | defensor | Paraguay | SOLALINDE | Club Olimpia (web oficial), 7a0, Última Hora |
| Miguel Ángel Piazza | Miguel Piazza | defensor | Uruguay | PIAZZA | Club Olimpia (web oficial), 7a0, CONMEBOL |
| Roberto Paredes | Roberto Paredes | defensor | Paraguay | PAREDES | Club Olimpia (web oficial), 7a0, Última Hora |
| Flaminio Sosa | Flaminio Sosa | defensor | Paraguay | SOSA | Wikipedia, CONMEBOL, 7a0 |
| Daniel Di Bartolomeo | Daniel Di Bartolomeo | defensor | Argentina | DIBARTOLOMEO | Wikipedia |
| Carlos Alberto Kiese | Carlos Kiese | mediocampista | Paraguay | KIESE | Club Olimpia (web oficial), 7a0, Última Hora |
| Luis Ernesto Torres | Luis Torres | mediocampista | Paraguay | TORRES | Club Olimpia (web oficial), 7a0, Última Hora |
| Rogelio Delgado | Rogelio Delgado | defensor | Paraguay | DELGADO | Club Olimpia (web oficial), 7a0 |
| Jorge Antonio Guasch | Jorge Guasch | mediocampista | Paraguay | GUASCH | Club Olimpia (web oficial), 7a0, 7a0, Transfermarkt |
| Hugo Ricardo Talavera | Hugo Talavera | mediocampista | Paraguay | TALAVERA | Club Olimpia (web oficial), 7a0, Última Hora |
| Evaristo Isasi | Evaristo Isasi | delantero | Paraguay | ISASI | Club Olimpia (web oficial), 7a0, CONMEBOL |
| Enrique Villalba | Enrique Villalba | delantero | Paraguay | VILLALBA | Club Olimpia (web oficial), 7a0, Última Hora |
| Osvaldo Aquino | Osvaldo Aquino | delantero | Paraguay | AQUINO | Club Olimpia (web oficial), 7a0, Última Hora |
| Alberto Giudice | Alberto Giudice | mediocampista | Paraguay | GIUDICE | 7a0, Blogolimpia |
| Eduardo Ortiz | Eduardo Ortiz | mediocampista | Paraguay | ORTIZ | Wikipedia, CONMEBOL, 7a0 |
| Adolfo Lazzarini | Adolfo Lazzarini | mediocampista | Paraguay | LAZZARINI | 7a0, Blogolimpia |
| Julio Díaz | Julio Díaz | delantero | Paraguay | DIAZ | 7a0, Blogolimpia |
| Domingo Samaniego | Domingo Samaniego | delantero | Paraguay | SAMANIEGO | 7a0, Blogolimpia |
| Mauro Céspedes | Mauro Céspedes | delantero | Paraguay | CESPEDES | Wikipedia, CONMEBOL |
| Alfredo Yaluk | Alfredo Yaluk | mediocampista | Paraguay | YALUK | Wikipedia |
| Miguel Michelagnoli | Miguel Michelagnoli | delantero | Paraguay | MICHELAGNOLI | Wikipedia, CONMEBOL |

Alineación titular de la final en La Bombonera (27/07/1979, según la web oficial): Ever Almeida; Alicio Solalinde, Roberto Paredes, Rubén Jiménez, Miguel Ángel Piazza; Luis Torres, Carlos Kiese, Hugo Talavera; Evaristo Isasi, Enrique Villalba, Osvaldo Aquino. Ingresaron Jorge Guasch y Rogelio Delgado. DT: Luis Cubilla.

## Plantel campeón 1990 (22 jugadores)

| Nombre | Nombre de fútbol | Puesto | Nacionalidad | Palabra | Fuentes |
| --- | --- | --- | --- | --- | --- |
| Éver Hugo Almeida | Ever Almeida | arquero | Uruguay | ALMEIDA | Club Olimpia (web oficial), 7a0, 7a0, Última Hora |
| Jorge Antonio Guasch | Jorge Guasch | mediocampista | Paraguay | GUASCH | Club Olimpia (web oficial), 7a0, 7a0, Transfermarkt |
| Juan Zacarías Ramírez | Juan Ramírez | defensor | Paraguay | JUANRAMIREZ | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Remigio Fernández | Remigio Fernández | defensor | Paraguay | FERNANDEZ | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Mario César Ramírez | Mario C. Ramírez | defensor | Paraguay | MARIOCESAR | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Silvio Suárez | Silvio Suárez | defensor | Paraguay | SUAREZ | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Herib Chamas | Herib Chamas | defensor | Paraguay | CHAMAS | 7a0, Transfermarkt |
| Daniel Santurio | Daniel Santurio | defensor | Uruguay | SANTURIO | 7a0, Transfermarkt |
| Fermín Balbuena | Fermín Balbuena | mediocampista | Paraguay | BALBUENA | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Luis Alberto Monzón | Luis Monzón | mediocampista | Paraguay | MONZON | Club Olimpia (web oficial), 7a0, Transfermarkt, Ahendu |
| Adolfo Jara Heyn | Adolfo Jara Heyn | mediocampista | Paraguay | JARAHEYN | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Vidal Sanabria | Vidal Sanabria | mediocampista | Paraguay | SANABRIA | Club Olimpia (web oficial), 7a0, Transfermarkt |
| Cristóbal Cubilla | Cristóbal Cubilla | delantero | Paraguay | CRISTOBAL | 7a0, Transfermarkt |
| Fidel Miño | Fidel Miño | mediocampista | Paraguay | MINO | 7a0, Transfermarkt |
| Robson Retamozo | Robson Retamozo | mediocampista | Paraguay | RETAMOZO | 7a0, Transfermarkt |
| César Castro | César Castro | defensor | Paraguay | CASTRO | 7a0, Transfermarkt |
| Carlos Guirland | Carlos Guirland | mediocampista | Paraguay | GUIRLAND | 7a0, Transfermarkt |
| Gabriel González | Gabriel González | mediocampista | Paraguay | GONZALEZ | Club Olimpia (web oficial), 7a0, Transfermarkt, Imortais do Futebol |
| Adriano Samaniego | Adriano Samaniego | delantero | Paraguay | ADRIANO | Club Olimpia (web oficial), 7a0, Transfermarkt, Ahendu |
| Raúl Vicente Amarilla | Raúl Amarilla | delantero | Paraguay | AMARILLA | Club Olimpia (web oficial), 7a0, Transfermarkt, Ahendu |
| Felipe Nery Franco | Neri Franco | delantero | Paraguay | NERIFRANCO | 7a0, Transfermarkt |
| Julián Coronel | Julián Coronel | arquero | Paraguay | CORONEL | 7a0, Transfermarkt |

Alineación titular de la final en Guayaquil (10/10/1990, según la web oficial): Ever Almeida; Juan Ramírez, Remigio Fernández, Mario Ramírez, Silvio Suárez; Fermín Balbuena, Jorge Guasch, Adolfo Jara Heyn; Luis Monzón, Raúl Amarilla, Adriano Samaniego. Ingresaron Gabriel González y Vidal Sanabria. DT: Luis Cubilla.

## Plantel campeón 2002 (27 jugadores)

| Nombre | Nombre de fútbol | Puesto | Nacionalidad | Palabra | Fuentes |
| --- | --- | --- | --- | --- | --- |
| Ricardo Javier Tavarelli | Ricardo Tavarelli | arquero | Paraguay | TAVARELLI | BDFA, 7a0, Club Olimpia (web oficial) |
| Danilo Vicente Aceval | Danilo Aceval | arquero | Paraguay | ACEVAL | BDFA, 7a0 |
| Ever Alexis Caballero | Ever Caballero | arquero | Paraguay | — (null) | BDFA |
| Néstor Daniel Isasi | Néstor Isasi | defensor | Paraguay | NESTORISASI | BDFA, 7a0, Club Olimpia (web oficial) |
| Eduardo da Silva Henrique | Henrique | defensor | Brasil | HENRIQUE | BDFA, 7a0, Club Olimpia (web oficial) |
| Nelson Fabián Zelaya | Nelson Zelaya | defensor | Paraguay | ZELAYA | BDFA, 7a0, Club Olimpia (web oficial) |
| Julio César Cáceres | Julio Cáceres | defensor | Paraguay | JULIOCACERES | BDFA, 7a0, Club Olimpia (web oficial) |
| Juan Ramón Jara | Juan Ramón Jara | defensor | Paraguay | JUANJARA | BDFA, 7a0 |
| Walter Ariel Fretes | Walter Fretes | defensor | Paraguay | FRETES | BDFA |
| Pedro Juan Benítez | Pedro Benítez | defensor | Paraguay | PEDROBENITEZ | BDFA, 7a0, Imortais do Futebol |
| Alfredo del Rosario Amarilla | Alfredo Amarilla | defensor | Paraguay | — (null) | BDFA |
| Julio César Enciso | Julio Enciso | mediocampista | Paraguay | ENCISO | BDFA, 7a0, Club Olimpia (web oficial) |
| Víctor Quintana | Víctor Quintana | mediocampista | Paraguay | QUINTANA | BDFA, 7a0, Club Olimpia (web oficial) |
| Miguel Ángel Benítez | Miguel Benítez | delantero | Paraguay | BENITEZ | BDFA, 7a0, Imortais do Futebol, Club Olimpia (web oficial) |
| Gastón Fernando Córdoba | Gastón Córdoba | mediocampista | Argentina | CORDOBA | BDFA, 7a0, Club Olimpia (web oficial), Imortais do Futebol |
| Virginio Cáceres | Virginio Cáceres | defensor | Paraguay | VIRGINIO | BDFA, 7a0, Imortais do Futebol |
| Sergio Daniel Orteman | Sergio Orteman | mediocampista | Uruguay | ORTEMAN | BDFA, 7a0, Club Olimpia (web oficial), Imortais do Futebol |
| Francisco Javier Esteche | Francisco Esteche | mediocampista | Paraguay | ESTECHE | BDFA, 7a0 |
| Carlos Cecilio Estigarribia | Carlos Estigarribia | mediocampista | Paraguay | ESTIGARRIBIA | BDFA, 7a0 |
| Tomás Alberto González | Tomás González | mediocampista | Paraguay | — (null) | BDFA |
| James Cardona | James Cardona | mediocampista | Colombia | CARDONA | BDFA |
| Juan Carlos Franco | Juan Carlos Franco | mediocampista | Paraguay | FRANCO | BDFA, 7a0, Club Olimpia (web oficial), Imortais do Futebol |
| Mauro Antonio Caballero | Mauro Caballero | delantero | Paraguay | CABALLERO | BDFA, 7a0, Club Olimpia (web oficial), Imortais do Futebol |
| Richart Martín Báez | Richart Báez | delantero | Paraguay | BAEZ | BDFA, 7a0, Club Olimpia (web oficial), Imortais do Futebol |
| Gilberto Ramón Palacios | Gilberto Palacios | delantero | Paraguay | PALACIOS | BDFA, 7a0 |
| Hernán Rodrigo López | Hernán Rodrigo López | delantero | Uruguay | HERNANLOPEZ | BDFA, 7a0, Club Olimpia (web oficial), Imortais do Futebol |
| Néstor Rolando Espinoza | Néstor Espinoza | delantero | Argentina | ESPINOZA | BDFA |

Alineación titular de la final (31/07/2002, según la web oficial): Ricardo Tavarelli; Néstor Isasi, Julio Cáceres, Nelson Zelaya, Henrique da Silva; Víctor Quintana, Julio Enciso, Sergio Orteman, Gastón Córdoba; Miguel Benítez, Richart Báez. Ingresaron Mauro Caballero, Juan Carlos Franco y Hernán Rodrigo López. DT: Nery Pumpido.

## Fuentes utilizadas

- **Club Olimpia (web oficial)** — <https://www.clubolimpia.com.py/historia>
- **7a0** — <https://7a0.com.br/es/competicoes/libertadores/1979/olimpia>
- **7a0** — <https://7a0.com.br/es/competicoes/libertadores/1990/olimpia>
- **7a0** — <https://7a0.com.br/es/competicoes/libertadores/2002/olimpia>
- **Wikipedia** — <https://es.wikipedia.org/wiki/Anexo:Temporada_1979_del_Club_Olimpia>
- **Última Hora** — <https://www.ultimahora.com/celebracion-olimpista-30-anos-la-primera-hazana-n241351>
- **Blogolimpia** — <http://blogolimpia.blogspot.com/2026/11/los-heroes-de-la-primera-copa.html>
- **CONMEBOL** — <https://www.conmebol.com/noticias/olimpia-y-43-anos-de-una-conquista-mundial>
- **BDFA** — <https://www.bdfa.com.ar/campeones-internacionales-2002-Copa-Libertadores-Olimpia-199.html>
- **Transfermarkt** — <https://www.transfermarkt.es/club-olimpia-asuncion/kader/verein/629/saison_id/1989>
- **Imortais do Futebol** — <https://imortaisdofutebol.com/esquadrao-imortal-olimpia-1988-1991>
- **Imortais do Futebol** — <https://imortaisdofutebol.com/esquadrao-imortal-olimpia-2002-2003>
- **Ahendu** — <https://ahendu.com.py/deportes/olimpia-revive-final-guayaquil-libertadores-1990>

## Exclusiones y dudas documentadas

- **Jorge Battaglia (arquero):** llegó a Olimpia en junio de 1990 (entrevista en Última Hora) y Transfermarkt lo lista en el plantel 1990, pero no aparece en las listas de plantel campeón relevadas (7a0, web oficial). Se excluye hasta confirmar su participación en la Libertadores 1990; su etapa como titular y finalista fue en 1991.
- **Jorge Villalba (mediocampista):** figura en el plantel 1990 de Transfermarkt pero no en 7a0 ni en las alineaciones de la final. Excluido por ahora.
- **Miguel Ramírez (defensor):** BDFA lo lista en el plantel 1990 con fecha de nacimiento 01/01/1900 (dato de relleno); sin otras fuentes que lo confirmen en la Libertadores 1990. Excluido.
- **«Rubén Giménez» (MC):** 7a0 lista por separado a «Rubén Jiménez (ZAG)» y «Ruben Gimenez (MC)»; livefutbol registra un Rubén Giménez uruguayo. La final de 1979 la jugó Rubén Jiménez (Toto), paraguayo; no se pudo verificar que el mediocampista sea otra persona, así que se cargó una sola ficha (Rubén Jiménez).
- **Andrés Torres, Gustavo Bobadilla, Aníbal Sosa y Miguel Ángel Garcete:** aparecen en la lista de 23 futbolistas de Blogolimpia, pero no en 7a0 ni en las alineaciones de la final ni de la Intercontinental. No se cargaron por depender de una sola fuente de tipo blog.
- **Carlos Torres y Gabriel Mendoza:** Imortais do Futebol los menciona como suplentes en el ciclo 1988-1991, pero no están en el plantel 1990 de 7a0/Transfermarkt. Excluidos.
- **Guido Alvarenga:** mencionado por Imortais do Futebol como recambio en 2002, pero ausente en BDFA y 7a0. Excluido hasta tener mejor respaldo.
- **Alfredo Amarilla, Ever Caballero y Tomás González:** integran el plantel 2002 según BDFA, pero sus nombres no caben en una palabra única de 12 letras sin recortes artificiales; quedan con `wordleWord: null`.

## Limitaciones

- La investigación se hizo en una sola pasada (30/12/2026); se priorizó que cada ficha tenga respaldo verificable antes que completar el plantel con nombres de fuentes únicas dudosas.
- Los datos de `from`/`to` son deliberadamente conservadores (años de las copas documentadas). Si el usuario quiere ampliarlos con la trayectoria completa en el club, se puede hacer en una iteración posterior con BDFA/livefutbol jugador por jugador.
- La Fase 2 (jugadores 2016–2026 y plantel actual) y la Fase 3 (ampliación histórica) quedan para después del lanzamiento; al agregarlos habrá que usar `releaseDay` futuro según `docs/superpowers/specs`.
