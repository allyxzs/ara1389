<p align="center"><img src="assets/demo.gif" alt="ARA 1389 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1389 logo" width="120"></p>

# ARA 1389 — Taller de Ciudades Históricas

**Una maqueta de manzana en terracota: convierte inspiración histórica en proyecto con costo y plazo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1389/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1389 crea proyectos inspirados en ciudades históricas: cada elemento de inspiración recibe nota de diseño (atractivo vs. dificultad), un rol en la composición (pieza central / apoyo / acento), y el taller totaliza presupuesto ajustado por dificultad, plazo en semanas e índice de coherencia de materiales.

- Trilingual interface EN (default) / PT / ES with selector and saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- Local and private: `127.0.0.1:13890` only, standard library only

## Interfaz

![ARA 1389](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1389 demo
./bin/ara1389 design exemplo/elementos.json
./bin/ara1389 grafico assets/grafico.svg
./bin/ara1389 serve   # http://127.0.0.1:13890
make check
```

## Demo determinista

```text
ARA 1389 — Historic Cities Atelier (demo, 2026-12-17)
- Tile roof pitch      score  70.4 centerpiece  old town houses · clay tile · x8 cost 2600.00
- Arched arcade        score  67.2 supporting   colonial square · brick · x6 cost 3402.00
- Cobblestone path     score  66.0 supporting   historic lanes · stone · x10 cost 1680.00
- Iron balcony         score  61.6 supporting   19th c. facades · iron · x4 cost 1612.00
- Stone fountain       score  60.8 supporting   market square · stone · x1 cost 1260.00
5 elements · budget 10554.00 · 9 weeks · coherence 64
```

## Entrada de ejemplo

Ver [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1389","porta":13890}` |
| GET | `/api/demo` | resultado determinista de la demo |
| POST | `/api/design` | análisis principal (cuerpo JSON como el ejemplo) |

## Pruebas

```bash
make check
```

Las pruebas cubren la puntuación central, los endpoints health/demo de la API, la página trilingüe (diccionarios EN/PT/ES con claves idénticas, selector, preferencia guardada, inglés por defecto) y los tres READMEs enlazándose.

## Privacidad

Corre solo en `127.0.0.1:13890`. Sin red externa, sin CDN, sin telemetría; tus datos nunca salen de tu máquina.

## Límites honestos

Límites honestos: boceto local de planificación a partir de los números que aportas. Presupuesto y plazo son estimaciones gruesas, no cotizaciones; no sustituye a arquitectos, ingenieros ni aprobaciones de patrimonio para obras en bienes protegidos.

## Licencia

MIT © 2026 allyxzs
