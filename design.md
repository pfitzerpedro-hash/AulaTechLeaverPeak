# Leaver Peak Design System

## 1. Visão geral

O Leaver Peak é uma plataforma SaaS de compliance aduaneiro para importadores
diretos e despachantes. Sua interface deve comunicar controle operacional,
clareza de risco e retorno financeiro, mantendo alta densidade de informação
sem perder legibilidade.

Este documento resume as decisões visuais e de interação que devem orientar
novas telas, componentes e fluxos do produto.

## 2. Princípios

- **Operacional antes de decorativo:** a interface prioriza decisões, prazos,
  pendências e riscos.
- **Hierarquia explícita:** títulos, valores, estados e ações devem ser
  identificáveis rapidamente.
- **Risco visível:** situações de revisão e risco usam estados semânticos
  consistentes, nunca apenas cor.
- **Confiança por consistência:** componentes, espaçamentos e padrões de
  navegação são reutilizados em todo o produto.
- **Valor mensurável:** economia, multas evitadas e valores CIF recebem
  tratamento visual de destaque.

## 3. Identidade visual

### 3.1 Paleta

| Papel | Direção |
|---|---|
| Primária | Azul-marinho Leaver Peak para navegação, ações e títulos |
| Destaque de valor | Dourado para ROI, economia e métricas financeiras |
| Fundo | Neutros azulados claros para superfícies e áreas de trabalho |
| Texto | Azul-marinho profundo para leitura principal e cinzas azulados para apoio |
| Sucesso | Verde para operações aprovadas e conformes |
| Atenção | Âmbar para revisão, prazos e pendências |
| Risco | Vermelho para inconsistências, multas e bloqueios |

Estados semânticos devem combinar cor, texto e ícone ou tratamento visual
adicional. A cor não deve ser o único indicador de status.

### 3.2 Tipografia

- **Interface:** Inter.
- **Dados tabulares e valores técnicos:** IBM Plex Mono ou fallback
  monoespaçado.
- Valores financeiros devem usar números tabulares e alinhamento à direita.
- Títulos e rótulos devem preservar contraste e leitura em alta densidade.

## 4. Layout e espaçamento

- Grid principal desktop de **12 colunas**.
- Ritmo base de **4 px**.
- Cards usam agrupamento interno consistente, com título, valor, contexto e
  ação organizados em uma hierarquia previsível.
- Tabelas devem priorizar leitura rápida, alinhamento por tipo de dado e
  densidade operacional.
- Formulários devem agrupar campos por tarefa e reservar espaço claro para
  validação, ajuda e mensagens de erro.
- Em telas menores, o grid deve colapsar progressivamente sem esconder estados
  críticos ou ações primárias.

## 5. Navegação operacional

A navegação lateral deve manter o contexto do workspace e organizar o produto
por tarefas operacionais. O item ativo precisa ser evidente por mais de uma
característica visual, como fundo, peso tipográfico e indicador lateral.

Áreas principais:

- Visão geral operacional
- Operações e processos de importação
- Documentos e DUIMPs
- Compliance e pendências
- Indicadores financeiros
- Configurações e administração

## 6. Componentes-base

### 6.1 Status de compliance

O componente de status comunica pelo menos três estados:

- **Aprovado:** operação conforme e liberada.
- **Em revisão:** requer análise ou possui pendência controlável.
- **Risco:** indica inconsistência, bloqueio ou possível impacto financeiro.

O status deve funcionar em tabelas, cards, detalhes de operação e filtros.

### 6.2 KPI card

O card de KPI apresenta:

1. Nome da métrica.
2. Valor principal.
3. Delta em relação ao período ou referência.
4. Tendência ou contexto.
5. Opcionalmente, ação para aprofundamento.

KPIs financeiros podem usar o dourado de destaque, sem substituir os estados
semânticos de risco.

### 6.3 Cards

Cards agrupam informações relacionadas e devem usar raio, espaçamento e sombra
discretos. O cabeçalho deve separar claramente título, descrição e ações do
conteúdo principal.

### 6.4 Tabelas

Tabelas operacionais devem:

- usar cabeçalho visualmente distinto;
- manter alturas de linha compactas, mas confortáveis;
- alinhar números e valores CIF à direita;
- preservar uma coluna de status visível;
- permitir leitura de identificadores e datas sem truncamento excessivo;
- oferecer estados de vazio, carregamento e erro.

### 6.5 Badges

Badges são reservados para estados, categorias e filtros curtos. Variantes
semânticas devem ser consistentes com aprovado, atenção e risco.

## 7. Padrões de interação

- Ações primárias usam o azul-marinho.
- Ações destrutivas ou de bloqueio usam o tratamento de risco e devem explicar
  a consequência.
- Mensagens de erro devem indicar o problema e a próxima ação.
- Estados de carregamento devem preservar a estrutura da tela.
- Estados vazios devem explicar por que estão vazios e oferecer um próximo
  passo quando aplicável.
- Filtros e busca devem manter os critérios ativos visíveis.

## 8. Acessibilidade

- Manter contraste adequado entre texto, fundo e estados.
- Não depender somente da cor para transmitir informação.
- Garantir foco visível e navegação por teclado.
- Usar rótulos associados a campos e nomes acessíveis para ícones e ações.
- Respeitar áreas de toque adequadas em interfaces responsivas.

## 9. Governança

Novos componentes devem:

1. Reutilizar tokens existentes antes de criar valores novos.
2. Definir estados padrão, foco, erro, vazio e carregamento quando aplicável.
3. Incluir exemplo de uso no preview do design system.
4. Documentar quando o componente é apropriado e quando não é.
5. Validar comportamento em desktop e telas menores.

O identificador técnico do pacote permanece `@workspace/truenorth-design-system`
por compatibilidade, enquanto a marca pública e a documentação usam Leaver
Peak.