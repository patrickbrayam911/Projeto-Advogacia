# Prompts de imagem: Vértice Advocacia (Leonardo.ai)

Prompts prontos para colar no **Leonardo.ai**. Eles estão em inglês porque o modelo responde melhor assim; as explicações estão em português.

## O que já temos e o que falta

Todas as imagens necessárias já foram geradas e estão no site, em `public/images/`. Os originais ficam em `design/imagens-originais/`.

| # | Imagem | Situação |
|---|---|---|
| 1 | Balança (topo da página) | Gerada, mas não usada: o desenho em SVG do topo foi mantido |
| 2 | Colunata ("O escritório") | ✅ No site (`escritorio-colunas.webp`) |
| 3a / 3b / 3c | Cards Civil, Família e Empresarial | ✅ No site (`area-*.webp`) |
| 4 | Sala de conversa ("Nossa essência") | ✅ No site (`essencia-sala.webp`) |
| 5 | Textura de fundo (contato) | ✅ No site, desfocada e bem apagada. Refazer só se quiser uma versão sem rejuntes |
| 6 | Imagem de compartilhamento | ✅ Pronta (`og-vertice.jpg`, 1200×630, nome e slogan aplicados com as fontes do site) |

Os prompts abaixo ficam como referência, para refazer ou criar variações.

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

## Depois de gerar

Salve em `public/` e me diga qual arquivo é qual. Eu faço o resto:
- renomeio os arquivos para `public/images/` (nomes sem espaço nem acento);
- converto para WebP;
- recorto nas proporções certas (cards 3:2, colunata 4:5, compartilhamento 1200×630);
- coloco no HTML e no CSS, com `alt`, `loading="lazy"` e tamanhos definidos;
- confiro em todas as larguras com os testes.
