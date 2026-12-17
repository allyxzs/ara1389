<p align="center"><img src="assets/demo.gif" alt="ARA 1389 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1389 logo" width="120"></p>

# ARA 1389 — Ateliê de Cidades Históricas

**Uma maquete de quarteirão em terracota: transforme inspiração histórica em projeto com custo e prazo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1389/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1389 cria projetos inspirados em cidades históricas: cada elemento de inspiração recebe nota de projeto (apelo vs. dificuldade), um papel na composição (peça central / apoio / acento), e o ateliê totaliza orçamento ajustado pela dificuldade, prazo em semanas e índice de coerência de materiais.

- Trilingual interface EN (default) / PT / ES with selector and saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- Local and private: `127.0.0.1:13890` only, standard library only

## Interface

![ARA 1389](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1389 demo
./bin/ara1389 design exemplo/elementos.json
./bin/ara1389 grafico assets/grafico.svg
./bin/ara1389 serve   # http://127.0.0.1:13890
make check
```

## Demo determinística

```text
ARA 1389 — Historic Cities Atelier (demo, 2026-12-17)
- Tile roof pitch      score  70.4 centerpiece  old town houses · clay tile · x8 cost 2600.00
- Arched arcade        score  67.2 supporting   colonial square · brick · x6 cost 3402.00
- Cobblestone path     score  66.0 supporting   historic lanes · stone · x10 cost 1680.00
- Iron balcony         score  61.6 supporting   19th c. facades · iron · x4 cost 1612.00
- Stone fountain       score  60.8 supporting   market square · stone · x1 cost 1260.00
5 elements · budget 10554.00 · 9 weeks · coherence 64
```

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1389","porta":13890}` |
| GET | `/api/demo` | resultado determinístico da demo |
| POST | `/api/design` | análise principal (corpo JSON como o exemplo) |

## Testes

```bash
make check
```

Os testes cobrem a pontuação central, os endpoints health/demo da API, a página trilíngue (dicionários EN/PT/ES com chaves idênticas, seletor, preferência salva, inglês padrão) e os três READMEs se linkando.

## Privacidade

Roda só em `127.0.0.1:13890`. Sem rede externa, sem CDN, sem telemetria; seus dados nunca saem da sua máquina.

## Limites honestos

Limites honestos: esboço local de planejamento a partir dos números que você fornece. Orçamento e prazo são estimativas grosseiras, não cotações; não substitui arquitetos, engenheiros nem aprovações de patrimônio para obras em bens tombados.

## Licença

MIT © 2026 allyxzs
