# Yara Xavier: site institucional

Landing page estática (sem build) para agendamento de epilação terapêutica, Formação VIP e lista de espera do e-book. Mobile first, visual editorial com tipografia statement serif.

## Executar localmente

```bash
python -m http.server 8000   # ou: py -m http.server 8000
```

Acesse `http://localhost:8000`. Use um servidor, pois os módulos ES não carregam via `file://`.

## Estrutura

```text
index.html                      # Conteúdo e seções
assets/css/site.css             # Sistema visual completo (tokens, layout, componentes)
assets/js/main.js               # Ações declarativas (data-action) e inicialização
assets/js/config/site.js        # Número do WhatsApp, link do grupo VIP e a mensagem de cada botão
assets/js/components/
  carousel.js                   # Carrossel único (scroll-snap, setas, contador, progresso, arraste)
  reels.js                      # Vídeos tocam só quando o reel ativo está visível
  tabs.js                       # Abas de depoimentos (acessíveis por teclado)
  navigation.js                 # Cabeçalho, menu em tela cheia, barra fixa de agendamento
  whatsapp.js                   # Monta o link do WhatsApp de cada botão (atributo data-wa)
```

## Sistema visual

- **Tipografia:** Instrument Serif (títulos) + Manrope (texto).
- **Cores:** ameixa `#241033`, noite `#170922`, manteiga `#F5E3A1`, marfim `#FAF7F0`, pele `#EFDCD0`.
- **Botões:** todos abrem o WhatsApp da Yara direto, com a mensagem do botão. Para mudar uma mensagem, edite `WHATSAPP_MESSAGES` em `site.js`; para criar um botão novo, use `data-wa="chave"`.
- **Carrosséis:** passam sozinhos (intervalo em `data-autoplay`, em ms), sem botões nem setas: a pessoa desliza ou arrasta para navegar, e o avanço retoma sozinho 4 s depois. Todos usam o mesmo componente. Para criar um novo, siga a marcação `[data-carousel] > [data-track]` com `[data-count]` e `[data-progress]` opcionais.
- **Conversão:** barra fixa de agendamento no celular (aparece após a capa, some no CTA final), CTAs com mensagem do WhatsApp pronta e passo a passo do agendamento.

## Antes de publicar

- Confirme `whatsappNumber` e preencha `grupoVipUrl` em `assets/js/config/site.js`.
- Revise com a cliente os depoimentos e as informações comerciais.
- Fontes vêm do Google Fonts (requer internet). Não há mais dependência do Tailwind.

## Verificação

`npm run check` valida a sintaxe dos módulos JavaScript.
