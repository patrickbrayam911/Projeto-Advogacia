# Estado do projeto e próximos passos

Atualizado em 06/12/2026. Este arquivo serve de passagem entre sessões. Arquitetura, comandos e regras técnicas estão no `CLAUDE.md`; o sistema visual está no `DESIGN.md`; o contexto de produto, no `PRODUCT.md`.

## Onde paramos

- Todo o trabalho está na branch **`melhorias-design`**, com 16 commits à frente da `main`. **Nada foi enviado (push) ainda**: a revisão conjunta vem antes.
- A suíte tem 31 testes Playwright e todos passam. O Prettier está limpo.
- O histórico foi reescrito para tirar as imagens originais do git. A branch `backup/antes-reescrita` guarda o estado anterior e pode ser apagada depois da aprovação.
- A pasta `.claude/` (a skill Impeccable) fica fora do git de propósito. Pergunte antes de versioná-la.

## Rodada de 06/12/2026: escultura 3D no hero (ainda não commitada)

- A marca vértice virou uma **escultura de bronze em three.js** (`hero-3d.js`), reconstruída com a skill img2threejs a partir de duas fotos geradas no Leonardo.ai (`prompt.md`, seção 9). A especificação está em `design/3d/object-sculpt-spec.json`; o preview de revisão fica em http://localhost:5173/design/3d/preview.html.
- **Aproximação aceita** pelo usuário: o contorno coincide 66% com a foto (a skill pede 85%) e o pipeline parou no limite de correções da primeira passada. As medidas vêm de linhas da foto recortada.
- O three.js (cerca de 145 kB gzip) só carrega depois da página, com GPU de verdade, sem movimento reduzido e sem economia de dados. Fora disso, ou se falhar, fica a marca SVG animada. `?hero3d` força o 3D (usado nos testes, porque o Chromium headless não tem GPU).
- 32 testes passam, incluindo um novo para o 3D. Falta revisar no navegador antes do commit.

## O que foi feito na rodada anterior

1. **Bloco A: acessibilidade e textos.** Rótulos, foco, link para pular o menu, estado sem JavaScript (o botão de envio nasce desabilitado) e varredura axe (WCAG 2.2 AA) em 390 e 1440px.
2. **Bloco B: base do projeto.** CSS formatado com Prettier, originais fora do git, README em português e CI no GitHub Actions (formatação, build e testes).
3. **Blocos C e D: conteúdo e confiança.** Identificação da OAB no rodapé, dados de contato, FAQ, página de privacidade (LGPD), cabeçalho fixo e seção `#responsavel` com um advogado responsável. Todos os dados reais estão entre `[colchetes]`.
4. **Duas críticas Impeccable (26/36 cada).** Todos os P1, P2 e P3 foram corrigidos. Os registros estão em `.impeccable/critique/`.
   - Mensagem principal reescrita, para pessoas e empresas.
   - Formulário com erros em português embaixo de cada campo, prévia ao vivo da mensagem e **modo demonstração** enquanto o número do WhatsApp for o de exemplo.
   - Menu hambúrguer até 960px, menu marcando a seção atual e cabeçalho que encolhe ao rolar.
   - Barra fixa de contato no celular.
   - Fotos novas geradas no Leonardo.ai: a porta entreaberta e a sala de conversa com água.
   - Comando `npm run verificar:publicacao`, que lista os campos de modelo que faltam preencher.
5. **Hero animado em SVG** (sem three.js; o img2threejs foi avaliado e descartado por peso e tom).
   - **Entrada (cerca de 3 segundos):** as lâminas descem e se encontram, o vértice acende e o halo se abre.
   - **Depois:** um brilho de lâmpada percorre as lâminas a cada 12 segundos e pausa fora da tela.
   - **No desktop:** a marca se inclina levemente na direção do mouse.
   - **Movimento reduzido:** a marca aparece parada.
   - Os tempos ficam em `styles.css`, na seção "Marca vértice".

## Próximos passos

1. **Revisão conjunta** no navegador (`npm run dev` → http://localhost:5173/).
2. Depois da aprovação:
   - `git push -u origin melhorias-design`;
   - abrir um PR para a `main` (é a primeira execução do CI);
   - apagar a branch `backup/antes-reescrita`.
3. **Antes de publicar para um escritório real** (`npm run verificar:publicacao` lista tudo o que falta):
   - número real do WhatsApp, em dois lugares do `index.html`, e o prazo de retorno em `data-response-time`;
   - nome e OAB do advogado responsável, da sociedade e do responsável técnico; endereço, telefone e e-mail;
   - contato do encarregado de dados e data na página de privacidade;
   - `og:image` com URL absoluta e `og:url`;
   - decidir onde hospedar. O GitHub Pages em subcaminho quebra os caminhos absolutos `/images` e `/fonts`; na raiz de um domínio (Netlify, Vercel, Cloudflare Pages) funciona sem ajuste.
4. **Pendência opcional:** a escala de tamanhos de fonte no cabeçalho de tokens do `DESIGN.md` não bate exatamente com o CSS. Para corrigir, rode `/impeccable document`.

## Lembretes para quem continuar

- O Vite 8 não aceita dois servidores do mesmo projeto. Pare o `npm run dev` antes de `npm test` e religue depois.
- Nunca invente advogados, números de OAB, depoimentos, resultados ou estatísticas, nem prometa resultado. Mantenha o aviso de "Layout demonstrativo" no rodapé.
- As imagens são geradas no Leonardo.ai com os prompts do `prompt.md`. Os originais vão para `design/imagens-originais/` (fora do git) e os WebP para `public/images/`.
