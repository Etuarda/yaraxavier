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

## Relatórios, cliques e mapa de calor

O site está preparado para o Microsoft Clarity, que oferece mapa de calor, gravações de sessão e relatórios gratuitamente. Crie um projeto em `https://clarity.microsoft.com`, copie o **Project ID** e cole em `clarityProjectId`, no arquivo `assets/js/config/site.js`.

Depois da ativação, o painel registra mapas de clique e rolagem e eventos como `whatsapp_click_atendimento`, `whatsapp_click_formacao` e `instagram_click`. O site mede a abertura do WhatsApp, mas não consegue confirmar se a pessoa enviou a mensagem dentro do aplicativo.

## Publicar no GitHub Pages

O repositório já inclui o workflow `.github/workflows/deploy-pages.yml`. Todo push na branch `main` publica automaticamente a versão mais recente do site.

No GitHub, abra **Settings → Pages** e, em **Build and deployment → Source**, selecione **GitHub Actions**. Depois do primeiro deploy, o site ficará disponível em:

`https://etuarda.github.io/yaraxavier/`

O andamento da publicação aparece na aba **Actions** do repositório.
