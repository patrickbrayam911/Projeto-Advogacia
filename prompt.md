# Prompts de imagem: Vértice Advocacia

Prompts prontos para colar no gerador de imagens (Midjourney, DALL·E, Imagen, Flux, Firefly…).
Os prompts estão em inglês porque a maioria dos modelos responde melhor assim. A explicação de cada um está em português.

Hoje o site não tem nenhuma imagem raster. A balança do hero é um SVG e as colunas do "O escritório" são desenhadas em CSS. As imagens abaixo substituem ou complementam esses pontos.

## Regras para todas as imagens

- **Paleta do site:** preto esverdeado `#111310`, painel `#181a16`, dourado envelhecido `#baa16d`, off-white quente `#eeeae0`. As imagens precisam ser escuras e de baixo contraste para conversar com o fundo.
- **Proibido** (vem do PRODUCT.md e das regras da OAB):
  - rostos reconhecíveis ou "advogados" que pareçam membros reais da equipe;
  - texto, logos e brasões;
  - símbolos oficiais (OAB, tribunais, bandeira);
  - martelo de juiz (é um clichê importado dos EUA e não é usado no Brasil);
  - cenas de vitória ou comemoração (sugerem promessa de resultado).
- **Saída:** gere em PNG na maior resolução possível. Depois converta para WebP/AVIF (o `sharp` já está nas dependências) e salve em `public/images/`.
- **Sufixo comum**, para colar ao fim de cada prompt se o gerador não guardar estilo:

```
low-key editorial photography, deep green-black shadows, muted aged-gold highlights, warm off-white accents, soft directional window light, fine film grain, shallow depth of field, quiet and serene mood, no text, no logos, no recognizable faces
```

---

## 1. Hero: escultura da balança (opcional, substitui o SVG)

**Onde:** `.hero-art`, à direita do título. **Proporção:** 4:5 (ex.: 1600×2000). **Arquivo:** `public/images/hero-balanca.webp`

Só vale a pena se a foto ficar claramente melhor que o SVG. Ela precisa de fundo escuro uniforme para o halo dourado do CSS continuar funcionando.

```
A sculptural bronze and brushed brass balance scale standing on a dark green-black stone plinth, perfectly balanced pans, photographed in a dark studio against a seamless deep green-black (#111310) backdrop, single soft key light from upper left creating a gentle golden rim on the metal, subtle reflections, centered composition with generous empty space above, museum object photography, low-key editorial photography, muted aged-gold highlights (#baa16d), fine film grain, no text, no logos, no people, 4:5
```

## 2. O escritório: colunas clássicas (substitui as colunas em CSS)

**Onde:** `.about-visual` (`.architecture`). **Proporção:** 4:5 ou 3:4 (ex.: 1500×2000). **Arquivo:** `public/images/escritorio-colunas.webp`

```
Close architectural detail of classical stone columns in a quiet colonnade at dusk, Brazilian neoclassical civic architecture, warm low sunlight grazing the fluted columns and casting long soft shadows, deep green-black shadows, stone tones of warm off-white and aged gold, calm and timeless, vertical composition with negative space on the left for overlaid text, low-key editorial photography, fine film grain, no people, no text, no signage, 4:5
```

## 3. Áreas de atuação: três still lifes (um por card)

**Onde:** `.practice-card`, como imagem de topo ou fundo sutil. **Proporção:** 3:2 (ex.: 1800×1200), as três com a mesma luz e o mesmo ângulo para formarem um conjunto. Gere as três na mesma sessão ou com a mesma *seed* ou referência de estilo.

### 3a. Direito Civil
**Arquivo:** `public/images/area-civil.webp`
```
Still life on a dark walnut desk: a neatly stacked contract with blank, unreadable pages, a classic fountain pen with gold nib resting diagonally, a brass paperweight, soft window light from the left, deep green-black background, muted aged-gold highlights, overhead three-quarter angle, minimal and orderly, low-key editorial photography, fine film grain, no readable text, no logos, no people, 3:2
```

### 3b. Família e Sucessões
**Arquivo:** `public/images/area-familia.webp`
```
Still life on a dark walnut desk: an old brass house key on a linen ribbon, a closed leather-bound family album, a small sprig of dried olive branch, soft warm window light from the left, deep green-black background, muted aged-gold highlights, overhead three-quarter angle, tender and calm, low-key editorial photography, fine film grain, no readable text, no photographs of faces, no people, 3:2
```

### 3c. Direito Empresarial
**Arquivo:** `public/images/area-empresarial.webp`
```
Still life on a dark walnut desk: a closed black leather portfolio, a brass desk compass, a folded architectural blueprint with unreadable lines, a reading glasses pair, soft window light from the left, deep green-black background, muted aged-gold highlights, overhead three-quarter angle, precise and strategic, low-key editorial photography, fine film grain, no readable text, no logos, no people, 3:2
```

## 4. Nossa essência: ambiente de conversa

**Onde:** seção `#diferenciais`, ao lado dos princípios ou como faixa larga. **Proporção:** 16:9 (ex.: 2400×1350). **Arquivo:** `public/images/essencia-sala.webp`

Mostra o "você no centro da conversa" sem mostrar pessoas reais. São duas cadeiras frente a frente, à espera.

```
An intimate, quiet meeting corner in a refined law office: two leather armchairs facing each other across a small round walnut table with two glasses of water and a closed notebook, tall window with sheer curtains letting in soft late-afternoon light, dark green-black walls, aged-gold brass lamp glowing softly, shelves of unlabeled leather books blurred in the background, welcoming and discreet atmosphere, low-key editorial interior photography, fine film grain, no people, no text, 16:9
```

## 5. Textura de fundo (contato e rodapé)

**Onde:** fundo sutil de `#contato` ou do rodapé, com opacidade baixa via CSS. **Proporção:** 1:1, deve repetir sem emenda (ex.: 1024×1024). **Arquivo:** `public/images/textura-pedra.webp`

```
Seamless tileable texture of dark green-black honed stone with very faint warm veining in aged gold, extremely subtle, low contrast, matte surface, even lighting, no vignette, no objects, top-down flat scan, 1:1
```

## 6. Imagem de compartilhamento (Open Graph / WhatsApp)

**Onde:** `<meta property="og:image">` no `index.html`. **Proporção:** 1200×630 (1.91:1). **Arquivo:** `public/images/og-vertice.jpg` (JPG, para compatibilidade com o WhatsApp).

Gere só a imagem de fundo. O nome "VÉRTICE" e o slogan devem ser aplicados depois, em código ou num editor, com as fontes do site (Cormorant Garamond e DM Sans), porque geradores erram letras.

```
Wide minimal composition: a small bronze and brass balance scale placed far right on a dark green-black stone surface, vast empty deep green-black (#111310) space on the left two-thirds for typography, single soft golden rim light, subtle film grain, elegant and quiet, low-key editorial still life photography, no text, no logos, 1.91:1
```

---

## Não precisa gerar

Favicon, ícone do iPhone e ícones das áreas já foram desenhados em SVG (`public/favicon.svg`, `public/apple-touch-icon.png`).

## Depois de gerar

Coloque os arquivos em `public/images/` com os nomes acima e me avise. Eu integro no HTML e no CSS:
- `<picture>` com WebP/AVIF;
- `width`/`height` definidos para evitar layout shift;
- `alt` descritivo, ou `aria-hidden` nas imagens decorativas;
- `loading="lazy"` em tudo abaixo da dobra;
- conferência nas larguras 360/390/768/1440 com os testes do Playwright.
