# Human Infrastructure

## Identidade e intenção

Human Infrastructure combina uma estrutura visual precisa com superfícies discretamente quentes e cor concentrada em poucos pontos. Em telas de trabalho, o canvas Warm Cloud e o texto Midnight Ink sustentam a leitura. Em aberturas e momentos de descoberta, a gramática dos estudos de marca ganha escala.

- **Quiet** para listas, formulários e sessões longas. Hierarquia por tipo, espaço e ação primária em índigo.
- **Active** para exploração e onboarding. Jade sinaliza exploração e laranja marca momentos de descoberta.
- **Expressive** para a abertura do catálogo e comunicação de marca. Uma superfície Midnight Ink enquadra os módulos gráficos, com um losango laranja como ponto focal.

## Fontes de verdade

- [Guia de identidade](../../ref/human-infrastructure-identidade-visual.md) e [estudos gráficos](../../ref/) definem paleta, temperatura e intenção.
- [Tokens executáveis](src/styles/theme.css) e [CSS global](src/index.css) dão os valores semânticos e sua integração com Tailwind.
- [Catálogo](src/components/catalog/) e Storybook mostram combinações, estados e exemplos implementados.

## Cores e superfícies

- Electric Indigo sustenta ações primárias, links e foco no tema claro. No escuro, o índigo ganha luminosidade para manter a presença sobre superfícies Midnight Ink e Deep.
- Digital Jade e Electric Orange são cores de marca. Para texto pequeno sobre o jade e o laranja originais, use Midnight Ink. Para acentos discretos, use os pares `explore` e `discover`.
- Warm Cloud é o canvas claro. Pure indica superfícies agrupadas e flutuantes. Use `border` para separação decorativa e `input` para o limite de controles.
- Feedback tem pares semânticos próprios. Use nome ou ícone identificável junto ao estado. O catálogo verifica contraste dos pares exibidos em ambos os temas. Ao adicionar um par, mire 4,5:1 para texto normal e 3:1 para limites interativos e indicadores de foco aplicáveis.

## Tipografia

Bricolage Grotesque dá presença e variação de forma a títulos. Inter sustenta texto corrido, rótulos e controles. Ambas são fontes variáveis hospedadas com a aplicação e usam fallback do sistema.

- Títulos de abertura usam peso 700, entrelinha compacta e largura controlada. Títulos de seção e cartão usam as classes `type-heading` e `type-title`.
- Textos de leitura usam entrelinha fluida e largura de até aproximadamente 65 caracteres quando o layout permite. Metadados e rótulos usam termos curtos. Use algarismos tabulares em colunas numéricas.

## Geometria, ritmo e densidade

A unidade de espaço é 4 px. Comece com 8–12 px entre elementos relacionados, 16–24 px entre agrupamentos e respiros maiores entre seções. O raio base de 10 px é escalado pelo tema. Controles comuns têm 40 px de altura e os de maior presença, 44 px. Agrupamentos usam borda ou contraste de superfície. Overlays recebem sombra para separar planos.

A grafia de marca combina arcos, módulos ortogonais, círculos e losangos na mesma malha. Use a ornamentação em áreas com espaço para leitura e mantenha informação essencial em texto. Em telas estreitas, reorganize grupos e quebre nomes longos antes de reduzir a escala dos alvos.

## Iconografia e movimento

Use Lucide com traço uniforme e escala proporcionada ao componente. Em botões só com ícone, forneça nome acessível. Em controles com texto, marque o ícone complementar como decorativo. Transições curtas marcam alteração de estado e abertura de camadas. A preferência por movimento reduzido elimina a duração perceptível dessas transições.

## Composição e UX

- Dê prioridade à ação que conclui a tarefa. Em formulários, mantenha rótulo persistente, erro ao lado do campo e foco visível.
- Em listas, apresente busca e filtros juntos. Identifique a diferença entre primeiro acesso, filtros sem resultado, erro recuperável e carregamento.
- Use texto e forma para distinguir estados. Conserve retorno de foco ao fechar um overlay e verifique a operação pelo teclado.

## Antipadrões

Botões laranja em toda a tela, texto branco pequeno sobre jade ou laranja, bordas decorativas como único limite de campo, placeholders no lugar de rótulos e sombras fortes em todos os cartões enfraquecem a hierarquia. Evite copiar o esquema de cor de uma campanha inteira para uma tela de trabalho.

## Decisões provisórias

O guia consolida paleta, papéis de marca e direção gráfica. A dupla tipográfica, o raio de 10 px, os valores funcionais de feedback e o símbolo modular do catálogo são propostas de aplicação. O símbolo é uma assinatura experimental do catálogo. Em um produto real, revise a densidade, a tipografia e a escala dos alvos com conteúdo representativo.
