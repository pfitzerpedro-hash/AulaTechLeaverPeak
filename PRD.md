# PRD — Leaver Peak Design System

> Sistema visual e de componentes para o Leaver Peak, SaaS de compliance para
> comércio exterior.

---

**Versão:** 1.0  
**Última atualização:** 19 de agosto de 2026  
**Status:** Draft  
**Driver:** Product / Design  
**Approver:** Founders / Product Lead

### Changelog

| Versão | Data | Autor | Alteração |
|---|---|---|---|
| 1.0 | 19/08/2026 | Leaver Peak Product | Documento inicial a partir das telas geradas no Stitch e do sistema visual formalizado |

---

## 1. Resumo executivo

O Leaver Peak já é um produto pago, usado por importadores diretos e
despachantes aduaneiros para gerar DUIMPs, acompanhar operações e calcular
multas evitadas. O produto também é utilizado como material de pitch para
investidores.

Este PRD formaliza um design system maduro e reutilizável para que novas telas
tenham consistência visual, alta legibilidade operacional e sinais de risco
claros. O sistema transforma as telas de referência do Stitch em uma fonte
única para cores, tipografia, espaçamento, grid, navegação e componentes
essenciais.

## 2. Problema

Sem uma linguagem visual formalizada:

- telas novas podem parecer produtos diferentes entre si;
- dados financeiros e tabulares podem perder legibilidade;
- estados de compliance podem ser interpretados de forma inconsistente;
- decisões de UI ficam dependentes de preferências individuais;
- o material de pitch perde a percepção de maturidade do produto;
- manutenção e evolução ficam mais lentas à medida que o produto cresce.

O problema não é apenas estético. Em um produto de compliance, uma distinção
fraca entre “aprovado”, “revisão pendente” e “risco de multa” pode gerar atraso
operacional ou decisão incorreta.

## 3. Objetivos

### Objetivos do produto

1. Criar uma linguagem visual reconhecível e consistente para todas as
   superfícies do Leaver Peak.
2. Priorizar clareza, escaneabilidade e precisão em dashboards e tabelas
   data-heavy.
3. Tornar estados de compliance semanticamente inequívocos.
4. Reduzir decisões repetitivas de design e acelerar a criação de novas telas.
5. Sustentar a percepção de produto maduro para clientes pagantes e
   investidores.
6. Disponibilizar componentes reutilizáveis para aplicações web futuras.

### Não objetivos

- Não redesenhar o fluxo de negócio de DUIMP.
- Não definir o modelo de dados, regras fiscais ou cálculo de multas.
- Não substituir pesquisa com usuários ou testes de usabilidade.
- Não criar uma biblioteca genérica para produtos fora do domínio de comércio
  exterior.
- Não definir identidade verbal completa, posicionamento ou estratégia de
  marketing.
- Não criar componentes para todas as possíveis telas antes de validar os
  padrões-base.

## 4. Usuários e necessidades

### Importador direto

Precisa acompanhar o volume de operações, visualizar exposição financeira e
entender rapidamente quais processos exigem ação.

### Despachante aduaneiro

Precisa alternar entre operações, documentos e pendências sem perder contexto,
com alta densidade de informação e status confiáveis.

### Liderança / financeiro

Precisa comunicar valor gerado — especialmente multas evitadas, economia
realizada e índice de compliance — para tomada de decisão e prestação de
contas.

### Investidor ou stakeholder externo

Precisa perceber clareza, consistência e maturidade operacional ao visualizar o
produto em um pitch ou demonstração.

## 5. Princípios de design

1. **Clareza antes de decoração:** a interface deve ajudar o usuário a decidir,
   não competir com os dados.
2. **Densidade organizada:** mostrar mais informação sem reduzir o conforto de
   leitura.
3. **Risco é explícito:** cores e labels de status devem funcionar juntos; cor
   nunca deve ser o único sinal.
4. **Valor merece destaque:** economia, multas evitadas e ROI usam o dourado de
   forma controlada e intencional.
5. **Operacional, não genérico:** navegação e componentes devem parecer feitos
   para o trabalho aduaneiro real.
6. **Consistência é uma feature:** novas telas devem consumir tokens e
   componentes existentes antes de criar variações locais.

## 6. Direção visual aprovada

### Paleta

| Papel | Direção | Uso |
|---|---|---|
| Primária | Azul-marinho Leaver Peak | Ações principais, navegação ativa, títulos e ênfase operacional |
| Destaque | Dourado / mostarda | Multas evitadas, ROI, economia e chamadas de valor |
| Neutros | Cinza-azulados | Fundos, bordas, textos secundários e superfícies de trabalho |
| Sucesso | Verde | Aprovado, conforme, geração concluída |
| Atenção | Âmbar | Revisão pendente, documento incompleto, atenção necessária |
| Risco | Vermelho controlado | Risco de multa, bloqueio, rejeição ou falha crítica |

Os estados semânticos devem usar simultaneamente ícone, label e cor de
superfície. O dourado não substitui o estado de atenção: ele é reservado para
valor e destaque financeiro.

### Tipografia

- **Interface e corpo:** Inter, com fallback para `ui-sans-serif`.
- **Dados e identificadores:** IBM Plex Mono, com fallback monoespaçado.
- **Valores tabulares:** algarismos tabulares (`tabular-nums`) para facilitar
  comparação vertical.

| Uso | Escala | Regra |
|---|---:|---|
| Display | 36/40 | Métricas hero e números de alto impacto |
| Título de página | 24/32 | Títulos de dashboard e relatórios |
| Título de seção | 16/24 | Cabeçalhos de cards e blocos |
| Corpo | 14/20 | Texto principal de operação |
| Label | 11/16 | Labels de campo, cabeçalhos de tabela e categorias |
| Dados | 13/20 | IDs, valores monetários, números e células densas |

### Espaçamento e grid

- Unidade-base de espaçamento: **4px**.
- Canvas desktop: **12 colunas**.
- Gutter principal: **24px**.
- Gap entre cards relacionados: **16px**.
- Inset de card: **16–20px**.
- Linha de tabela: **44px**.
- Célula de tabela: **12px horizontal**.
- Gap entre label e campo: **8px**.
- Gap entre grupos de formulário: **16px**.
- Em telas estreitas, reduzir para uma coluna antes de comprimir dados
  financeiros ou status.

## 7. Escopo do sistema

### Foundations

- Tokens de cor em modo claro e escuro.
- Tipografia, pesos e escala.
- Espaçamento, raio e densidade.
- Grid de aplicação.
- Regras de uso de números e tabelas.

### Componentes-base

1. **Botões**
   - Primary para ação principal.
   - Secondary/outline para ações de apoio.
   - Ghost para ações contextuais.
   - Destructive para ações irreversíveis ou de risco.
   - Estados disabled e loading.

2. **KPI / Metric Card**
   - Label de métrica.
   - Valor principal.
   - Delta com direção.
   - Contexto temporal.
   - Variante com borda dourada para métrica de valor.

3. **Compliance Status**
   - Aprovado.
   - Revisão pendente.
   - Risco de multa.
   - Ícone + label + superfície semântica.

4. **Data Table**
   - Cabeçalho compacto.
   - Linhas de 44px.
   - Valores numéricos alinhados à direita.
   - Fonte tabular para valores financeiros.
   - Hover e estado selecionado.
   - Legenda quando o contexto exigir.

5. **Operational Sidebar**
   - Marca e contexto do workspace.
   - Navegação ativa em azul-marinho.
   - Badge para pendências.
   - Perfil do operador no rodapé.
   - Estrutura preparada para estado colapsado e responsivo.

6. **Cards e superfícies**
   - Borda discreta.
   - Sombra mínima.
   - Raio controlado.
   - Hierarquia clara entre header, conteúdo e footer.

## 8. Fluxos e histórias de usuário

### História 1 — Identificar risco operacional

**Como** despachante aduaneiro,  
**quando** reviso operações recentes,  
**quero** reconhecer imediatamente quais exigem atenção,  
**para** priorizar meu trabalho antes do prazo aduaneiro.

### História 2 — Demonstrar valor financeiro

**Como** líder de importação,  
**quando** abro o dashboard,  
**quero** visualizar multas evitadas e tendência de compliance,  
**para** comunicar o retorno do Leaver Peak à diretoria.

### História 3 — Navegar entre áreas do produto

**Como** operador recorrente,  
**quando** alterno entre operações, documentos e relatórios,  
**quero** manter uma navegação lateral previsível,  
**para** não perder contexto nem tempo.

### História 4 — Criar uma tela nova

**Como** designer ou engenheiro do Leaver Peak,  
**quando** começo uma nova tela,  
**quero** consumir tokens e componentes prontos,  
**para** preservar consistência e entregar com mais velocidade.

## 9. Critérios de aceitação

### Tokens e tema

- [ ] Dado que uma tela consome o pacote do Leaver Peak, quando importa o tema,
      então ela recebe as cores, tipografia, espaçamento e raio oficiais.
- [ ] Dado que a aplicação alterna para modo escuro, quando renderiza a
      interface, então os papéis semânticos continuam disponíveis com contraste
      adequado.
- [ ] Nenhuma nova tela deve definir localmente uma cor equivalente a um token
      existente.

### Status de compliance

- [ ] Dado um item aprovado, quando ele aparece em uma tabela ou card, então
      apresenta ícone, label “Aprovado” e tratamento de sucesso.
- [ ] Dado um item pendente, quando ele aparece em uma tabela ou card, então
      apresenta ícone, label “Revisão pendente” e tratamento de atenção.
- [ ] Dado um item em risco, quando ele aparece em uma tabela ou card, então
      apresenta ícone, label “Risco de multa” e tratamento de risco.
- [ ] O significado do status continua compreensível sem depender apenas da
      cor.

### Dados e legibilidade

- [ ] Valores monetários usam algarismos tabulares e alinhamento consistente.
- [ ] Tabelas mantêm linhas com altura mínima de 44px.
- [ ] Uma tabela densa continua legível em desktop sem truncar valor ou status.
- [ ] Cards de KPI mostram valor, label e contexto da variação.

### Navegação

- [ ] A seção ativa da navegação lateral é distinguível sem depender apenas de
      hover.
- [ ] Pendências podem aparecer como badge no item de navegação relacionado.
- [ ] A navegação se adapta a telas menores sem ocultar o contexto da seção
      atual.

### Qualidade de apresentação

- [ ] O dashboard de referência deve parecer um produto acabado e utilizável,
      não um conjunto de componentes isolados.
- [ ] Componentes principais devem ter estados de hover, focus, disabled e
      loading quando aplicável.
- [ ] Textos e labels da interface não devem usar emojis como sinal de status.

## 10. Métricas de sucesso

As metas abaixo são hipóteses iniciais e devem ser calibradas com dados do
produto:

| Métrica | Meta inicial | Como medir |
|---|---:|---|
| Novas telas que usam tokens oficiais | 100% | Auditoria de PR / revisão visual |
| Novas telas que reutilizam componentes-base | ≥ 80% | Auditoria mensal |
| Tempo de implementação de uma tela padrão | -25% | Comparar antes/depois do sistema |
| Incidentes de interpretação de status | Redução contínua | Feedback de clientes e suporte |
| Legibilidade de dados financeiros | ≥ 90% de aprovação | Teste rápido com usuários |
| Consistência visual em pitch/demo | 100% das telas principais | Checklist de apresentação |

## 11. Alternativas e contexto competitivo

| Alternativa | Como o problema é resolvido hoje | Oportunidade para o Leaver Peak |
|---|---|---|
| Planilhas e documentos internos | Cada equipe cria suas próprias cores, tabelas e status | Unificar risco, valor e operação em uma interface confiável |
| ERPs e sistemas legados | Interfaces densas, genéricas e difíceis de escanear | Oferecer clareza moderna sem perder profundidade operacional |
| Ferramentas de compliance horizontais | Status e workflows não refletem o contexto aduaneiro | Codificar DUIMP, multas evitadas e importação como linguagem nativa |
| Telas produzidas sem sistema | Cada nova área toma decisões visuais novamente | Acelerar entrega com tokens e padrões comprovados |

## 12. Roadmap

### Now — Base aprovada

- Tokens de cor, tipografia, espaçamento e modo escuro.
- Botões, cards, badges, tabelas e navegação lateral.
- Status semânticos de compliance.
- Dashboard operacional de referência.
- Guia visual navegável.

### Next — Validação de produto

- Validar leitura de status e números com importadores e despachantes.
- Adicionar estados de loading, empty, error e permissionamento aos componentes.
- Criar padrões de filtros, busca, paginação e exportação.
- Medir tempo de criação de uma tela nova usando o sistema.

### Later — Escala

- Expandir padrões de relatórios econômicos e gráficos.
- Formalizar componentes de documentos e timeline de operação.
- Criar checklist automatizado de consumo do design system.
- Documentar variações mobile e acessibilidade em fluxos críticos.

## 13. Dependências e riscos

### Dependências

- Participação de produto e engenharia na adoção dos componentes.
- Acesso a feedback de usuários pagantes.
- Definição de métricas de uso e tempo de implementação.
- Revisão das telas existentes para identificar exceções legítimas.

### Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Tokens são ignorados por telas futuras | Alto | Tornar o consumo do pacote padrão de novos projetos |
| Dourado usado em excesso | Médio | Reservar dourado para valor e destaque, não para toda ação |
| Status entendidos apenas pela cor | Alto | Exigir ícone e label em todos os estados |
| Densidade reduz acessibilidade | Alto | Validar contraste, foco, zoom e leitura com usuários |
| Sistema vira burocracia | Médio | Priorizar componentes de maior recorrência e documentar exceções |

## 14. Decisões em aberto

1. Quais métricas reais de adoção e tempo de implementação serão usadas para
   substituir as metas iniciais?
2. O modo escuro será exposto a todos os clientes ou apenas a usuários
   avançados?
3. Quais componentes de filtragem e busca têm maior impacto nas operações
   atuais?
4. Qual nível de suporte mobile é necessário para importadores e despachantes?
5. Quem será o aprovador final de exceções ao sistema visual?

## 15. Definição de pronto

O design system será considerado pronto para adoção quando:

- tokens e componentes estiverem disponíveis no pacote compartilhado;
- o dashboard de referência estiver aprovado por produto e design;
- pelo menos uma tela real do produto tiver sido migrada;
- uma nova tela puder ser criada sem duplicar tokens ou componentes;
- status de compliance tiverem sido validados com usuários;
- o PRD e o guia visual tiverem owner e cadência de revisão definidos.
