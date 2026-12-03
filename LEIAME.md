# Clientes de A a Z · site de lançamento

Três páginas estáticas, sem framework e sem build. Para publicar, suba a pasta inteira
(os 3 `.html` + `assets/`) em qualquer hospedagem estática.

| Página | Arquivo | Função |
|---|---|---|
| VSL | `index.html` | H1, H2, vídeo e botão de checkout que aparece no pitch |
| Upsell | `upsell.html` | Confirma a compra e oferece o produto 2 |
| Obrigado | `obrigado.html` | Próximos passos e acesso à área de membros |

## Onde configurar (um lugar só: `assets/app.js`, bloco `CONFIG`)

- `VIDEOS`: um item por lead, com o ID do vídeo no VTurb, o segundo do pitch e a UTM do lead.
  - Lead 1 · 17:32,8 (`1052.8`) · Lead 2 · 17:53,6 (`1073.6`) · Lead 3 · 18:06,6 (`1086.6`)
- `ATRASO_BOTAO_VERDE`: segundos entre o botão branco e o verde (padrão `30`).
- `CHECKOUT_BRANCO_URL` (R$ 297) e `CHECKOUT_VERDE_URL` (R$ 247, nova oferta), na Zouti.
- `UPSELL_SIM_URL`, `UPSELL_NAO_URL`, `AREA_MEMBROS_URL` e `SUPORTE_URL`.

Como funciona na VSL: no pitch do lead aparece o botão branco; 30s depois aparece o verde, acima dele.
Quem já chegou numa etapa e volta à página vê os botões daquela etapa direto.
Os checkouts recebem as UTMs da página e, se a página não tiver `utm_content`, recebem `utm_content=lead1/2/3`.

## Como colocar o vídeo (VTurb)

Cole o código de incorporação do VTurb dentro de `<div class="media" id="vsl">` em `index.html`.
Pode ser o código do teste A/B com os 3 vídeos: o site descobre qual ID carregou e usa a minutagem dele.
No VTurb não é preciso configurar "Mostrar conteúdo oculto" nem script de delay: o site já faz isso.

Testes: `?pitch=5` simula o branco em 5s e o verde 30s depois. Sem player colado, os dois botões aparecem direto (prévia).

## Placeholders a trocar (textos entre `{{ }}`)

**index.html:** H1 e H2 já preenchidos com o Par A (os pares B e C estão num comentário logo acima do H1, prontos para troca).
**upsell.html (mini VSL):** cole o embed dentro de `<div class="media media-mini" id="vsl-upsell">`.
**upsell.html:** subtítulo, nome do produto 2, 3 benefícios, preço "de" e "por", imagem do produto
(tire a classe `media-vazia` e coloque `<img class="offer-img" src="assets/produto-2.jpg" alt="...">`).
**obrigado.html:** subtítulo, textos dos 3 passos, e-mail de suporte.
**Todas:** links de Termos de uso e Privacidade no rodapé.
