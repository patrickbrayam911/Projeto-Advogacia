# Prompts de imagem: Vértice Advocacia (Leonardo.ai)

Prompts prontos para colar no **Leonardo.ai**. Eles estão em inglês porque o modelo responde melhor assim; as explicações estão em português.

## O que já temos e o que falta

Todas as imagens necessárias já foram geradas e estão no site, em `public/images/`. Os originais ficam em `design/imagens-originais/`.

| # | Imagem | Situação |
|---|---|---|
| 1 | Balança (topo da página) | Gerada, mas não usada: o topo agora tem a marca "vértice" em SVG |
| 2 | Colunata ("O escritório") | Substituída pelo 7 |
| 3a / 3b / 3c | Cards Civil, Família e Empresarial | ✅ No site (`area-*.webp`) |
| 4 | Sala de conversa ("Nossa essência") | Substituída pelo 8 |
| 7 | Porta entreaberta ("O escritório") | ✅ No site (`escritorio-porta.webp`) |
| 8 | Sala de conversa com água ("Como atuamos") | ✅ No site (`essencia-sala-agua.webp`, recortada em 16:9) |
| 5 | Textura de fundo (contato) | ✅ No site, desfocada e bem apagada. Refazer só se quiser uma versão sem rejuntes |
| 9 | Marca vértice em bronze (referência para o 3D, não vai ao site) | ✅ Gerada (`design/imagens-originais/vertice-frente.jpg` e `vertice-tres-quartos.jpg`) |
| 6 | Imagem de compartilhamento | ✅ Pronta (`og-vertice.jpg`, 1200×630, nome e slogan aplicados com as fontes do site) |

Os prompts ficam como referência, para refazer ou criar variações.

**Não precisa gerar:** favicon, ícone do iPhone e ícones das áreas. Eles já foram desenhados em SVG.

Não se preocupe com os nomes dos arquivos. Salve em `public/` com qualquer nome e me diga qual é qual; eu renomeio, converto para WebP e ajusto o tamanho.

---

## Configuração no Leonardo.ai

1. **Modelo:** um modelo fotográfico realista. Use o mais recente que o seu plano oferecer, por exemplo da família Phoenix ou Lucid. Use o mesmo modelo em todas as imagens.
2. **Style / Preset:** *Photography* ou *Cinematic*. Evite *Dynamic*, *Illustration* e similares.
3. **Contraste:** baixo ou médio. As imagens precisam ficar escuras e suaves para combinar com o fundo do site.
4. **Referência de estilo:** esta é a configuração mais importante para os cards combinarem entre si.
   - Para o **3b**, envie `public/practice-card.jpg` e `public/Família e Sucessões.jpg` como **Style Reference** (no Leonardo, fica no botão de *Image Guidance* / referência de imagem), com força média.
   - Use **Style Reference**, não *Content Reference*, para o modelo copiar só a luz, a cor e a mesa, sem repetir os objetos.
5. **Quantidade:** gere 4 variações por prompt e escolha a melhor.
6. **Negative prompt:** cole sempre o bloco abaixo, se o seu modelo tiver esse campo. Alguns modelos novos não têm; nesse caso, o final de cada prompt já repete o essencial.

```
text, letters, words, watermark, logo, signature, readable writing, faces, people, hands, person, judge gavel, gavel, flag, coat of arms, bright colors, saturated colors, blue tones, purple tones, neon, white background, overexposed, cartoon, illustration, 3d render, plastic look, cluttered
```

### Regras para todas as imagens
- **Paleta:** fundo verde-quase-preto `#111310`, bronze envelhecido `#baa16d`, marfim quente `#eeeae0`, madeira escura de nogueira.
- **Proibido:**
  - rostos ou pessoas;
  - texto legível, logos e brasões;
  - símbolos da OAB, de tribunais ou da bandeira;
  - martelo de juiz (é um clichê dos EUA e não é usado no Brasil);
  - cenas de vitória ou comemoração (sugerem promessa de resultado).

---

## 3b. Card Família e Sucessões (prioridade)

**Dimensões no Leonardo:** proporção **3:2**, por exemplo 1536×1024. Se o seu plano só oferecer quadrado, gere 1024×1024 mesmo, com o objeto bem no centro.
**Referência de estilo:** `practice-card.jpg` + `Família e Sucessões.jpg` (veja o passo 4).

O card precisa ter a mesma mesa de nogueira, a mesma luz lateral de janela e o mesmo ângulo dos outros dois. O tema é **acolhimento e continuidade da família**, sem mostrar pessoas.

```
Still life photograph on a dark walnut desk: an old brass house key resting on a folded cream linen ribbon beside a closed, worn leather-bound family album, a small sprig of dried olive branch, soft warm window light from the left with gentle falloff, deep green-black background, muted aged-gold highlights on the brass, overhead three-quarter angle, calm and tender mood, minimal composition with generous empty space, low-key editorial photography, fine film grain, shallow depth of field, no people, no hands, no faces, no readable text, no logos
```

**Alternativa**, se a primeira sair cheia demais:
```
Still life photograph on a dark walnut desk: two antique brass keys on a single ring lying on a closed leather notebook, soft warm window light from the left, deep green-black background, muted aged-gold highlights, overhead three-quarter angle, quiet and intimate mood, minimal composition, low-key editorial photography, fine film grain, no people, no hands, no readable text, no logos
```

---

## 6. Imagem de compartilhamento (opcional: refazer no formato certo)

**Dimensões no Leonardo:** a maior opção larga disponível, perto de **1.91:1**. Por exemplo 1536×800, ou 16:9 em 1824×1024 (eu recorto para 1200×630).
**Referência de estilo:** `Imagem de compartilhamento.jpg` + `hero-art.jpg`.

Deixe os dois terços da esquerda **vazios**. O nome "VÉRTICE" e o slogan entram depois, em código, com as fontes do site; o gerador não deve escrever nada.

```
Wide minimal still life: a small antique bronze and brass balance scale placed on the far right of a dark green-black marble plinth, the left two-thirds of the frame completely empty deep green-black (#111310) wall for typography, single soft golden rim light from the upper right, subtle film grain, elegant and quiet, low-key editorial still life photography, no text, no letters, no logos, no people
```

---

## 5. Textura de fundo (opcional: refazer sem emenda)

**Dimensões:** 1024×1024 (quadrado).
**No Leonardo:** ative a opção **Tiling** (repetição sem emenda), se o modelo escolhido oferecer. Sem ela, a textura não repete sem emenda.
**Referência de estilo:** `Textura de fundo.jpg`, que tem a cor certa.

```
Seamless tileable texture of dark green-black honed marble, one continuous slab with no tiles and no grout lines, very faint thin warm veining in aged gold, extremely subtle and low contrast, matte surface, perfectly even flat lighting, no vignette, no shadows, no objects, top-down flat scan
```

---

## 7. O escritório: porta entreaberta (substitui a colunata, prioridade)

**Onde entra:** a primeira foto depois do topo, na seção "O escritório". No computador ela aparece como um quadro alto; no celular, como uma faixa larga (16:9). Por isso o assunto precisa ficar **no centro**, com folga em volta.
**Dimensões:** 1024×1024 (quadrado).
**Referência de estilo:** `area-civil.webp` e `essencia-sala-agua.webp` (Style Reference, força média), para manter a mesma luz baixa e a mesma madeira de nogueira.

**Por quê:** colunas, balanças e martelos são as imagens de todo escritório. Uma porta entreaberta com luz quente fala do primeiro passo: entrar para conversar.

```
Quiet interior still life: a heavy dark walnut door left slightly ajar in a dim study, a narrow vertical blade of warm golden lamplight spilling through the gap onto a dark wooden floor, deep green-black walls (#111310), aged brass door handle catching the light, subject centered with generous empty space around it, low-key editorial photography, soft film grain, calm and private atmosphere, no people, no text, no letters, no logos, no columns, no scales of justice
```

Se a porta não convencer, uma alternativa no mesmo espírito:

```
Quiet still life on a dark walnut desk: a single brass desk lamp switched on, casting a warm pool of light over a closed leather notebook and a fountain pen, the rest of the room falling into deep green-black shadow (#111310), subject centered with empty space around it, low-key editorial photography, soft film grain, no people, no text, no letters, no logos
```

---

## 8. Sala de conversa sem taças (substitui a atual)

**Onde entra:** "Nossa essência", abaixo do botão. Proporção **4:3**.
**Dimensões:** 1024×768.
**Referência de estilo:** a antiga sala de conversa (a dos originais) como **Content Reference** (força baixa a média), para manter as poltronas, a janela e a luminária, trocando só o que está na mesa.

**Por quê:** taças de vinho sugerem bar ou encontro social. Para quem chega com um divórcio ou um inventário, a mesa deve sugerir conversa séria: água e um caderno.

```
A calm consultation corner in a dark wood-paneled study: two worn brown leather armchairs facing each other, a small round dark walnut side table between them holding a glass water carafe, two plain water glasses and a closed notebook, a floor lamp with a warm fabric shade switched on, soft daylight through a sheer curtain on the left, deep green-black walls (#111310), low-key editorial interior photography, soft film grain, no people, no text, no wine, no alcohol, no logos
```

---

## 9. Marca vértice em bronze (referência para o 3D do topo)

**Onde entra:** esta foto **não vai para o site**. Ela serve de referência para o img2threejs reconstruir a marca vértice como objeto 3D em código, no topo da página. Por isso as regras aqui são outras: fundo neutro, objeto inteiro e bem recortado, sem clima de cena.
**Dimensões:** 1024×1024 (quadrado), objeto ocupando cerca de 70% da altura.
**Referência de imagem:** `design/referencias/vertice-referencia.png` como **Content Reference** (força média a alta), para o modelo manter a forma exata: duas lâminas retas e chanfradas, de topo reto, que se encontram num vértice embaixo, com a lâmina direita na frente da esquerda e uma pequena esfera polida no ponto de encontro.
**Gere as duas vistas.** A reconstrução fica bem melhor com a frontal **e** a de três quartos.

Vista frontal:

```
Studio product photograph of a small freestanding sculpture: a tall letter V made of two thin, flat, straight bars of aged brushed bronze, each bar about 1 cm thick with crisp beveled edges and square-cut flat tops, the two bars meeting at a sharp point at the bottom where the right bar passes slightly in front of the left one, a small polished bronze sphere set exactly at the meeting point, the sculpture standing on its point on a thin dark stone disc base. Straight-on frontal view, camera at the height of the sculpture's center, orthographic feel, the whole object fully visible and centered with even margins. Plain seamless medium warm-gray studio backdrop (#5a5c55), soft large key light from the upper left, gentle rim light from the right to separate the silhouette, soft contact shadow. Satin metallic finish with subtle brushed grain, no patina spots. Sharp focus everywhere, neutral color, no props, no text, no letters engraved, no logo, no people, no hands, no reflections of a room.
```

Vista de três quartos (mesmo objeto, gire uns 35°):

```
Same studio product photograph of the bronze V sculpture, now seen from a three-quarter angle, rotated about 35 degrees to the right, camera slightly above center, revealing the thickness of both bars, their beveled edges, the flat square-cut tops and how the right bar crosses in front of the left one at the bottom point, small polished bronze sphere at the vertex, thin dark stone disc base. Whole object fully visible and centered. Plain seamless medium warm-gray studio backdrop (#5a5c55), soft key light from the upper left, rim light from the right, soft contact shadow. Satin aged brushed bronze, sharp focus, no props, no text, no logo, no people.
```

Salve as duas em `design/imagens-originais/` como `vertice-frente.jpg` e `vertice-tres-quartos.jpg`.

---

## Depois de gerar

Salve em `public/` e me diga qual arquivo é qual. Eu faço o resto:
- renomeio os arquivos para `public/images/` (nomes sem espaço nem acento);
- converto para WebP;
- recorto nas proporções certas (cards 3:2, colunata 4:5, compartilhamento 1200×630);
- coloco no HTML e no CSS, com `alt`, `loading="lazy"` e tamanhos definidos;
- confiro em todas as larguras com os testes.
