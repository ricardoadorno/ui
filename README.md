# Human Infrastructure

Design system e playground em React, TypeScript e Vite. O Storybook e a aplicação usam os mesmos componentes shadcn/ui sobre Base UI e o mesmo tema Tailwind CSS v4.

## Uso local

Use Node conforme o manifesto, pnpm 10.6.5 e `pnpm install --frozen-lockfile`. As versões do catálogo local estão em `pnpm-workspace.yaml`. Os scripts de desenvolvimento incluem `pnpm dev` e `pnpm storybook`.

O [catálogo completo](http://localhost:5173/catalogo) tem busca, páginas de categoria e links diretos para 27 componentes e 12 padrões. O [playground](http://localhost:5173) permite buscar, filtrar e criar projetos de demonstração em memória, e o tema escolhido é salvo no navegador. A tabela de entregas aceita busca, filtro e ordenação. Os gráficos permitem consultar os valores em uma tabela. A tecla `F6` leva o foco às notificações abertas.

No [Storybook](http://localhost:6006), use **Tema** na barra do preview para comparar estados em claro e escuro. A aplicação monta o provedor de notificações na raiz e o Storybook cria um gerenciador por story.

## Tema e manutenção

| Caminho | Responsabilidade |
| --- | --- |
| [DESIGN.md](DESIGN.md) | Identidade, decisões e critérios de aplicação |
| [src/styles/theme.css](src/styles/theme.css) | Paleta, papéis semânticos, raio, ritmo e feedback |
| [src/index.css](src/index.css) | Entrada de estilos e mapeamento Tailwind |
| [components.json](components.json) | Configuração shadcn, aliases e base |
| [src/components/ui](src/components/ui) | Componentes do registry oficial e variantes locais |
| [src/components/patterns](src/components/patterns) | Formulário e menu do espaço, cartões, tabela, gráficos, ações e feedback |
| [src/features/projects](src/features/projects) | Playground e suas stories |
| [AGENTS.md](AGENTS.md) | Fluxo persistente de trabalho para agentes |
| [docs/design-decisions.md](docs/design-decisions.md) | Decisões iniciais e validação |

Altere o tema em `theme.css`, mantendo os pares semânticos de claro e escuro. Para novas fontes, atualize o carregamento e os usos em `index.css` e registre a intenção em `DESIGN.md`. Revise a galeria e os estados de foco e contraste no Storybook.

A partir de `packages/ui`, consulte `pnpm dlx shadcn@latest info --json`, `pnpm dlx shadcn@latest docs <componente>` e `pnpm dlx shadcn@latest add <componente> --dry-run`. Revise o diff antes de integrar mudanças ao código local. Use as [habilidades do workspace](../../.agents/skills) para descoberta e stories.

## Reuso

A API pública inclui `@human-infrastructure/ui` (Button, Card e Dialog e suas partes), subcaminhos `components/*`, `patterns/*`, `styles.css` e `theme.css`. As exportações apontam para TSX e CSS fonte. Use React 19 como peer e compile `styles.css` com Tailwind 4. O pacote ainda é privado. `pnpm pack` produz um pacote de origem para consumidores que precisem fixar a versão sem registry. Veja o [diagnóstico de integração](docs/ecosystem-local.md).

Para uma nova marca, atualize os tokens semânticos dos dois temas, a documentação de intenção, as stories e as jornadas que cobrem os fluxos do produto.
