# Dr. Fst. Eduardo Sassi — site inicial

Template estático responsivo, sem framework e sem dependências de JavaScript externas. Preparado para GitHub + Cloudflare Pages.

## Estrutura

- `index.html`: conteúdo, metadados SEO, Open Graph e dados estruturados.
- `styles.css`: layout responsivo, tipografia e identidade visual.
- `script.js`: menu mobile, ano automático, links de WhatsApp e banner de intenção de saída em desktop.
- Botão flutuante do WhatsApp: fixo no canto inferior direito em desktop e celular. O banner de saída aparece uma vez por sessão quando o cursor sai pelo topo da janela em dispositivos com mouse; não detecta com confiabilidade o fechamento de abas e não é exibido em telas touch.
- `config.js`: configurações que devem ser preenchidas antes da publicação.
- `assets/`: ilustração vetorial de apoio. O único símbolo de marca é o símbolo de fisioterapia escolhido, carregado do Wikimedia Commons.
- `robots.txt`: permite rastreamento; `index.html` usa `noindex, follow` enquanto o site está no domínio temporário. O `sitemap.xml` será criado quando o domínio definitivo estiver escolhido.
- `_headers`: cabeçalhos HTTP para Cloudflare Pages.

## Antes de publicar

1. O `config.js` já está configurado com o WhatsApp informado: `5541992241206`. Confira se o número está correto antes de divulgar.
2. Quando o domínio `.com.br` for escolhido, configure `canonical`, `og:url`, `og:image` e ative indexação no HTML.
3. Atualize `robots.txt` e crie o `sitemap.xml` com as URLs finais.
4. Confira endereço, serviços, área de atendimento, textos e informações profissionais.
5. O site divulga o nome profissional, CREFITO-8 333469-F e endereço presencial confirmado. Confira telefone, horários, área de atendimento e demais informações antes da divulgação.
6. Adicione fotos reais e autorizadas da clínica/equipe, otimizadas em WebP ou AVIF, quando disponíveis.

## Publicação no Cloudflare

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta para a raiz do repositório.
2. No painel Cloudflare, entre em **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Autorize o GitHub e selecione o repositório.
4. O site atual está em um endereço temporário `*.workers.dev`. Confirme no painel do Cloudflare o comando e o fluxo de deploy configurados para esse Worker.
5. Depois, conecte o domínio `.com.br` escolhido e troque os metadados e arquivos de SEO para a URL final.

## Google e Meta

- Google Tag Manager: instale o snippet oficial fornecido pela sua conta GTM no `<head>` e o trecho `noscript` logo após a abertura de `<body>`.
- Google Analytics 4: preferencialmente configure pelo Google Tag Manager para centralizar tags.
- Meta Pixel: configure pelo GTM ou adicione o código oficial da Meta.
- Google Search Console: após escolher o domínio e publicar o sitemap, verifique o domínio e envie `/sitemap.xml`.

Não coloque chaves secretas ou tokens privados no HTML/JavaScript público. Para cookies e rastreadores não essenciais, implemente uma solução de consentimento compatível com a LGPD antes de ativá-los.

## Performance e responsividade

O site usa HTML sem framework, CSS responsivo, JavaScript pequeno, ilustração SVG local e respeito à preferência `prefers-reduced-motion`. O layout usa fontes disponíveis no sistema, sem requisições externas para arquivos de fonte.

Antes do lançamento, teste em:
- Android e iOS, em telas pequenas e grandes.
- Desktop e notebook.
- Lighthouse / PageSpeed Insights (mobile e desktop).
- Navegação por teclado e leitor de tela.

## Observações

Este é um template inicial, não uma auditoria jurídica, médica ou de SEO. Revise todas as informações e valide a conformidade profissional e de privacidade antes de publicar. Não há formulário de coleta de dados nesta versão.


## Identidade visual e marca
O símbolo da fisioterapia escolhido pelo proprietário é usado em versão monocromática no cabeçalho, rodapé, favicon e elemento visual. A fonte é o [arquivo Physiotherapy symbol.svg no Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Physiotherapy_symbol.svg), dedicado ao domínio público pelo autor. A paleta azul–verde-água, transparências e animações são implementadas em CSS; animações respeitam `prefers-reduced-motion`.
