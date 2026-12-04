# Decisões e validação

## 2 de dezembro de 2026 · Fundação inicial

### Stack

A pasta continha referências e o manual, sem aplicação ou metadados Git. A fundação foi implementada na raiz como SPA com React 19.3.1, TypeScript 5.9.3 e Vite 8.4.1, em Node 24.16.0 e npm 12.0.2. O lockfile registra as versões resolvidas.

A CLI shadcn 4.23.1 inicializou o preset Nova. `shadcn info --json` confirmou `style: base-nova`, `base: base`, Lucide, Tailwind v4 e o alias `@`. O núcleo tem 15 módulos do registry oficial sobre Base UI 1.9.0, com customização local de tokens e variantes. O catálogo usa Storybook 11.0.1, Vitest 5.1.2 e Playwright 1.65.2.

### Identidade

O guia em `ref/` fornece os valores originais das cinco cores, a família de neutros e os papéis de índigo, jade e laranja. Os estudos visuais dão a gramática de arcos, módulos, círculos e losangos. A abertura do catálogo aplica essa gramática em uma composição abstrata, e as telas de trabalho usam a intensidade Quiet.

No tema escuro, um índigo mais luminoso preserva contraste na ação primária. Sucesso e aviso têm pares próprios. Bricolage Grotesque, Inter, a unidade de 4 px, o raio de 10 px, o símbolo modular e as cores funcionais são propostas de aplicação registradas em [DESIGN.md](../DESIGN.md).

### Operação

As habilidades oficiais de shadcn e Storybook foram instaladas no escopo de `.agents/skills/`. O `AGENTS.md` mantém o trecho oficial gerado pelo Storybook e indica o comando Vitest que valida os dois temas. A demonstração usa fixtures em memória e persiste apenas a escolha de tema. Os scripts de build produzem saídas estáticas separadas para aplicação e catálogo.

## 2 de dezembro de 2026 · Ampliação do catálogo

O registry oficial no preset `base-nova` adicionou Checkbox, Radio Group, Input Group, Combobox e Slider para formulários. Table, Progress, Dropdown Menu, Sheet, Alert Dialog e Toast atendem às composições de dados e aos fluxos de interação. As dependências compartilhadas do registry reutilizam os controles já presentes no projeto.

A galeria mostra preferências editáveis com validação, cartões de métrica e progresso, uma tabela de entregas com filtro e painel lateral e uma confirmação de arquivamento reversível. O toast usa o provedor da Base UI. A notificação da frente mantém a ação de fechar acessível, e os controles de notificações cobertas ficam ocultos enquanto a pilha está recolhida.

Gráficos de barras e linha usam o Chart do shadcn com Recharts e os tokens `chart-*` existentes. Cada gráfico inclui uma tabela de valores. Os exemplos de formulários, tabela, sobreposições e gráficos são carregados ao abrir suas abas. Os dados de demonstração ficam em memória. [Toast da Base UI](https://base-ui.com/react/components/toast) · [Chart do shadcn](https://ui.shadcn.com/docs/components/base/chart)

Nesta etapa, as 44 stories passaram nos dois temas com axe e os oito testes Playwright passaram em Chromium. Também passaram o lint, a tipagem e os builds da aplicação e do Storybook. A CLI do Storybook aprovou as 22 stories de `src/components/patterns` com axe após reiniciar o servidor local. O build do catálogo mantém o aviso de tamanho para dependências do Storybook. A revisão visual conferiu formulário, tabela e gráficos em desktop e mobile, a rolagem interna da tabela a 320 px, o contraste dos eixos em escuro e o foco nas notificações com `F6`.

## 2 de dezembro de 2026 · Páginas do catálogo

A aplicação expõe um índice em `/catalogo`, seis rotas por categoria e uma rota para cada um dos 27 componentes e 12 padrões. As categorias exibem as demonstrações em sequência e o índice mantém links individuais pesquisáveis. A navegação usa links nativos e o fallback do Vite para abertura direta e recarga das rotas. Em telas estreitas, o exemplo individual aparece acima da navegação lateral.

As páginas reutilizam os componentes shadcn/Base UI e as composições do playground, com carregamento por categoria. O estado misto de Checkbox usa um traço visual além do atributo acessível. A preferência de tema continua no armazenamento local.

A verificação no localhost abriu as 39 rotas individuais e comparou o índice com os arquivos instalados em `src/components/ui`. A navegação por âncoras dentro de categorias, a abertura de páginas individuais e a ordem do exemplo em telas estreitas foram conferidas em Chromium. Passaram os 10 testes Playwright, as 49 stories em cada tema, o lint, a tipagem e os builds da aplicação e do Storybook.

## Verificações da fundação inicial

| Verificação | Resultado |
| --- | --- |
| `npm ci` em uma pasta temporária | Aprovado com o `package-lock.json`. O npm 12 informou o bloqueio do pós-instalação de esbuild |
| `npm run lint` e `npm run typecheck` | Aprovados |
| `npm run build` | Aprovado |
| `npm run build-storybook` | Aprovado. O Vite emitiu aviso de tamanho para dependências do catálogo |
| `npm run test:stories` | 25 stories aprovadas em claro e escuro. 50 execuções com axe, contratos de interação e contraste de 13 pares de cor por tema |
| `npm run test:e2e` | 7 testes aprovados em Chromium. Incluem navegação, filtro e busca, validação e criação, retorno de foco, preferência de movimento e layout |
| `npx storybook tools docs list` | Listou as entradas reais do catálogo |
| `npx storybook tools test run src/components/ui/button.stories.tsx` | 3 stories aprovadas, sem violações axe. A configuração usa um projeto Vitest e roda os temas em sequência no script completo |

A revisão visual em Chromium cobriu a abertura em 1440 × 900 e 390 × 844, a galeria de cores, o diálogo de criação em escuro e o preview do Storybook com alternância de tema. Os testes também verificaram a ausência de overflow horizontal em 768 × 1024 e 320 × 720 nos dois temas. A opção `--changed` do Storybook fica disponível em uma futura cópia com Git. A revisão humana da tipografia e do símbolo está pendente.

## Monorepo pnpm

- O catálogo Vite, o Storybook e as respectivas suítes vivem em `packages/ui`. O pacote privado `@human-infrastructure/ui` exporta fontes, estilos e tokens para futuros aplicativos vinculados por `workspace:*`. React e React DOM são dependências peer, com a versão de desenvolvimento fixada no catálogo do workspace.
- Um lockfile e um catálogo pnpm centralizam a instalação. Turborepo organiza os builds e seu cache local. As suítes de navegador executam a cada chamada.
- Os aliases internos são definidos em `imports` no manifesto do pacote. TypeScript, Vite e shadcn resolvem o mesmo mapeamento.
