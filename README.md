# Iris Tattoo — site portfólio (one page)

Site estático, autoral, em uma página, para a tatuadora **Iris Xavier** ([@iristattoo_](https://www.instagram.com/iristattoo_/)), de João Pessoa (PB). HTML5, CSS3 e JavaScript puro, sem build, sem dependências e sem CDN. As imagens estão incluídas no projeto; a tipografia usa fontes locais do sistema como fallback.

> **Antes de publicar:** as fotos são de clientes da artista e foram obtidas de publicações públicas (Instagram/Threads dela e Tattoo2me). Conteúdo público não implica autorização para reprodução. Peça a autorização dela (e dos clientes, quando aplicável) antes de colocar o site no ar.

## Como rodar localmente

Os scripts usam ES Modules, que não carregam por `file://`. Sirva a pasta com qualquer servidor estático:

```bash
# na pasta iris-tattoo
python3 -m http.server 8080
# ou: npx serve .
```

Abra `http://localhost:8080`.

## Estrutura

Os arquivos do site ficam na raiz, e imagens e videos ficam em `assets/`. Os caminhos no HTML sao relativos a `index.html`.

```
index.html                 página única (conteúdo, SEO, JSON-LD, lightbox)
style.css                  estilos mobile-first
main.js                    header, menu móvel, indicador, progresso e cursor
gallery.js                 lightbox (dialog nativo, teclado, swipe e scroll lock)
animations.js              revelações com IntersectionObserver
assets/images/iris-tattoo-01.jpg ... iris-tattoo-15.jpg  fotos locais do portfolio e retrato
assets/videos/iris-tattoo-video-01.mp4 ... video-06.mp4  videos do portfolio
```

## Como trocar ou adicionar uma imagem

As 14 obras ficam em `index.html`, entre os marcadores da galeria. As fotos estao em `assets/images/iris-tattoo-01.jpg` a `iris-tattoo-15.jpg`; o arquivo 01 e o retrato e as demais imagens aparecem no portfolio. Os seis videos estao em `assets/videos/iris-tattoo-video-01.mp4` a `video-06.mp4`. A galeria e o lightbox leem os itens diretamente do HTML.

## Creditos das imagens

| Arquivo | Origem |
| --- | --- |
| `assets/images/iris-tattoo-01.jpg` a `iris-tattoo-15.jpg` | Imagens locais do portfolio e retrato da artista |
| `assets/videos/iris-tattoo-video-01.mp4` a `video-06.mp4` | Videos locais do portfolio |
## Conteúdo pendente de confirmação

- **Estúdio:** a bio cita @reversotattoo e publicações recentes marcam @solunatattoo_. O site mostra apenas a cidade.
- **Domínio:** sem domínio definido, não há `canonical` nem URLs absolutas no Open Graph (`og:image` e `og:url` precisam ser atualizados).

## Acessibilidade e desempenho

Semântica com `h1 → h2 → h3`, textos alternativos, foco visível, menu móvel com `aria-expanded` e Escape, lightbox com foco preso, `Esc` e setas, `prefers-reduced-motion` respeitado, dimensões explícitas para evitar salto de layout e carregamento preguiçoso na galeria.
