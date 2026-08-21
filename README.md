# Leaver Peak

Design system e documentação de produto para uma plataforma SaaS de compliance
aduaneiro e comércio exterior.

O Leaver Peak ajuda importadores diretos e despachantes aduaneiros a acompanhar
operações, gerar DUIMPs, identificar pendências e comunicar valor financeiro,
como economia realizada e multas evitadas.

## Objetivo do projeto

Este repositório formaliza a base visual reutilizável do Leaver Peak para que
novas telas sejam consistentes, legíveis e orientadas à operação. O sistema foi
estruturado a partir das telas de referência do Stitch e documentado no PRD.

Principais prioridades:

- clareza e escaneabilidade em dashboards e tabelas densas;
- distinção inequívoca entre aprovado, revisão pendente e risco de multa;
- destaque controlado para ROI, economia e multas evitadas;
- componentes reutilizáveis para acelerar novas telas;
- experiência consistente para operação diária e apresentações do produto.

## Conteúdo

- [`PRD.md`](./PRD.md) — requisitos, usuários, escopo, histórias, critérios de
  aceitação, roadmap e métricas de sucesso.
- [`design.md`](./design.md) — fundamentos visuais, componentes, padrões de
  interação, acessibilidade e governança.
- [`artifacts/truenorth-design-system`](./artifacts/truenorth-design-system) —
  pacote navegável do design system e seus componentes.

> O identificador técnico `@workspace/truenorth-design-system` foi preservado
> por compatibilidade com o artefato existente. A marca pública do produto é
> Leaver Peak.

## Direção visual

### Cores

- **Azul-marinho:** ações principais, navegação ativa e ênfase operacional.
- **Dourado:** ROI, economia e métricas de valor.
- **Neutros azulados:** fundos, bordas e superfícies de trabalho.
- **Verde:** aprovado e conforme.
- **Âmbar:** revisão pendente e atenção necessária.
- **Vermelho:** risco, bloqueio, rejeição ou falha crítica.

Estados de compliance usam cor, ícone e label em conjunto. A cor nunca deve ser
o único indicador de significado.

### Tipografia e layout

- Inter para interface e texto.
- IBM Plex Mono ou fallback monoespaçado para dados e identificadores.
- Espaçamento baseado em múltiplos de 4 px.
- Grid desktop de 12 colunas, com gutter principal de 24 px.
- Valores financeiros com algarismos tabulares e alinhamento consistente.

## Componentes principais

- **Compliance Status:** aprovado, revisão pendente e risco de multa.
- **KPI / Metric Card:** métrica, valor, delta, tendência e contexto temporal.
- **Data Table:** tabelas densas com cabeçalho compacto, status e valores
  financeiros legíveis.
- **Operational Sidebar:** navegação por operações, documentos, compliance,
  indicadores e configurações.
- **Cards e superfícies:** agrupamento claro de título, conteúdo e ações.
- **Botões e badges:** ações primárias, secundárias, contextuais e estados
  semânticos.

## Estrutura do projeto

```text
artifacts/
├── api-server/                    # Servidor de API do workspace
├── mockup-sandbox/                # Pré-visualização de componentes
└── truenorth-design-system/       # Design system Leaver Peak
    ├── docs/                      # Guias de consumo
    ├── scripts/                   # Geração de tokens e tema
    ├── src/components/            # Componentes reutilizáveis
    ├── src/preview/               # Galeria e demos
    └── tokens.json                # Tokens oficiais
```

## Desenvolvimento

O projeto usa pnpm e organiza os artefatos como um workspace.

### Instalação

```bash
pnpm install
```

### Executar o design system

```bash
pnpm --filter @workspace/truenorth-design-system run dev
```

### Validar tipos

```bash
pnpm --filter @workspace/truenorth-design-system run typecheck
```

Antes de criar um componente ou tela nova:

1. consulte os tokens e componentes existentes;
2. leia os guias em `artifacts/truenorth-design-system/docs/`;
3. reutilize os padrões oficiais antes de criar estilos locais;
4. inclua estados de foco, carregamento, vazio e erro quando aplicável;
5. valide a leitura em desktop e telas menores.

## Status

**Base visual aprovada — em evolução para validação de produto.**

O roadmap inclui validar os estados e valores com usuários, expandir padrões de
filtros e busca, documentar fluxos mobile e migrar telas reais do produto.

## Licença

Projeto privado do produto Leaver Peak.