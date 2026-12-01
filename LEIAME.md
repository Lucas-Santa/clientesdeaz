# Clientes de A a Z · site de lançamento

Três páginas estáticas, sem framework e sem build. Para publicar, suba a pasta inteira
(os 3 `.html` + `assets/`) em qualquer hospedagem estática.

| Página | Arquivo | Função |
|---|---|---|
| VSL | `index.html` | H1, H2, vídeo e botão de checkout que aparece no pitch |
| Upsell | `upsell.html` | Confirma a compra e oferece o produto 2 |
| Obrigado | `obrigado.html` | Próximos passos e acesso à área de membros |

## Onde configurar (um lugar só: `assets/app.js`, bloco `CONFIG`)

- `PITCH_SECONDS`: segundo do vídeo em que o botão aparece (ex.: `754` = 12min34s). Com `null`, o botão aparece direto.
- `CHECKOUT_URL`: link do checkout (botão da VSL).
- `UPSELL_SIM_URL`: link de compra do upsell (1 clique da plataforma).
- `UPSELL_NAO_URL`: para onde vai quem recusa (padrão: `obrigado.html`).
- `AREA_MEMBROS_URL` e `SUPORTE_URL`.

Quem já viu o pitch uma vez e volta à página vê o botão direto.

## Como colocar o vídeo

Cole o embed do player dentro de `<div class="media" id="vsl">` em `index.html`.
- Com `<video>` nativo, o botão segue o tempo real do vídeo.
- Com player em iframe (YouTube, Vimeo, Panda, VTurb), o tempo conta a partir do carregamento da página.
  Panda e VTurb também têm a função própria de "exibir elemento no tempo X"; se preferir usá-la, aponte para `#cta`.

## Placeholders a trocar (textos entre `{{ }}`)

**index.html:** H1 e H2 já preenchidos com o Par A (os pares B e C estão num comentário logo acima do H1, prontos para troca).
**upsell.html (mini VSL):** cole o embed dentro de `<div class="media media-mini" id="vsl-upsell">`.
**upsell.html:** subtítulo, nome do produto 2, 3 benefícios, preço "de" e "por", imagem do produto
(tire a classe `media-vazia` e coloque `<img class="offer-img" src="assets/produto-2.jpg" alt="...">`).
**obrigado.html:** subtítulo, textos dos 3 passos, e-mail de suporte.
**Todas:** links de Termos de uso e Privacidade no rodapé.
