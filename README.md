# Amigos Pet Rações — versão integrada

Site institucional responsivo em HTML, CSS e JavaScript puros.
Um único `index.html` atende celular, tablet, notebook e desktop.

## Estrutura

```
amigos-pet-racoes-integrado/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── img/
        └── logo.png
```

A organização de pastas (`css/`, `js/`) é a mesma usada pela equipe mobile.

## Como rodar

Abra o `index.html` no navegador ou use a extensão Live Server do VS Code.
Para publicar na Vercel, aponte para a raiz desta pasta — é um projeto estático, sem build.

## Estratégia de responsividade

O CSS é **mobile-first**: o estilo base é o layout do time mobile e as media queries
com `min-width` ampliam o layout conforme a tela cresce. Nenhuma seção é duplicada.

| Breakpoint | O que muda |
|---|---|
| base (até 639px) | uma coluna, menu em painel, botões de largura total |
| 640px | serviços, fotos e marcas em 3 colunas; botões lado a lado |
| 768px | menu horizontal no cabeçalho; seções em duas colunas; textos alinhados à esquerda |
| 1024px | espaçamentos maiores, menu à direita do logo, tipografia ampliada |
| 1280px | largura máxima de 1180px, hero com logo em tamanho cheio |

## JavaScript

- Link do WhatsApp com mensagem padrão aplicado a todos os `[data-whats]`
- Menu responsivo (abre/fecha, fecha ao clicar num link, com Esc e ao voltar para desktop)
- Cabeçalho compacto ao rolar (o endereço recolhe)
- Botão flutuante some ao chegar no rodapé
- Destaque do link da seção visível
- Aviso "aberto agora / fechado agora" calculado pelo horário real (seg–sáb, 09:00–19:00)
- Ano do rodapé automático

## Pendências

1. **Foto de acessórios em baixa resolução** — a imagem de coleiras/guias/brinquedos
   (`assets/img/acessorios.jpg`) veio em 141×176px, bem menor que as outras duas.
   Fica visível no card, mas com menos nitidez. Se a loja tiver uma foto maior desse
   expositor, vale substituir.
2. **Mapa** — o `iframe` usa o endereço em texto. Se a loja tiver ficha no Google Maps,
   troque pelo código de incorporação oficial.
3. **Versão desktop** — já implementada; ver a seção abaixo com o resumo das classes e IDs.

## Referência rápida de classes e IDs

O CSS é mobile-first: o estilo base é o layout de celular e as media queries com
`min-width: 640px`, `768px`, `1024px` e `1280px` ampliam o layout progressivamente
até o desktop (faixa fixa de endereço/horário, cards com hover, "sobre" em 3 colunas).

- Estrutura: `.container`, `.section`, `.section--alt`, `.section--verde`, `.section__grade`, `.section__title`, `.section__cabecalho`
- Cabeçalho: `.header`, `.header__top`, `.header__bottom`, `.header--compacto`, `.menu`, `.menu__lista`, `.menu-botao`
- Conteúdo: `.hero`, `.destaques`, `.servicos`, `.marcas`, `.bairros`, `.fotos`, `.horarios`, `.contatos`, `.mapa`
- Rodapé: `.cta`, `.footer`, `.fab-whats`
- IDs de seção: `#topo`, `#sobre`, `#servicos`, `#marcas`, `#entrega`, `#fotos`, `#visite`, `#contato`

## Dados usados

Todas as informações vieram do questionário respondido pela loja (Entrega 1):
endereço, horário, WhatsApp, Instagram, produtos, marcas, regiões de entrega e o
destaque da ração a granel.
