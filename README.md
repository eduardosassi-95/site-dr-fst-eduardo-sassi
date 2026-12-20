# Dr. Fst. Eduardo Sassi — site

Site estático responsivo, sem framework. O endereço oficial do site é **https://eduardosassi.fst.br/**. O repositório está conectado ao Cloudflare Workers Builds: commits na branch `main` acionam a publicação do Worker `site-dr-fst-eduardo-sassi`. O endereço `https://site-dr-fst-eduardo-sassi.eduardosassi.workers.dev/` é o endereço técnico secundário do Worker, não o endereço principal a divulgar.

> Para continuar o projeto com a mesma direção, público, critérios editoriais e estado técnico, leia o [guia de continuidade](HANDOFF.md).

## Estrutura

- `index.html`: conteúdo da página inicial, metadados, Open Graph e dados estruturados.
- `artigos.html` e páginas HTML na raiz: páginas de atendimento e guias para pacientes.
- `styles.css`: layout responsivo, tema escuro, animações e cards.
- `script.js`: menu, ano automático, links do WhatsApp e banner de saída.
- `config.js`: configurações públicas do site, incluindo o telefone do WhatsApp.
- `_headers`: regras de cabeçalho para os arquivos estáticos servidos pelo Cloudflare Workers.
- `exit-intent.js`: arquivo de compatibilidade para páginas antigas ainda em cache; a lógica atual do banner está em `script.js`.
- `robots.txt`: permite rastreamento e aponta para `https://eduardosassi.fst.br/sitemap.xml`. As páginas indexáveis usam canonical e `index, follow` no domínio oficial `https://eduardosassi.fst.br`.
- Retrato profissional e foto da sala são imagens publicadas pelo proprietário no Perfil da Empresa do Google. O símbolo oficial da fisioterapia é a única marca.

## Publicação pelo GitHub

- A integração Cloudflare Workers Builds está conectada ao repositório e à branch `main`.
- Um commit na `main` inicia o build e a publicação do Worker automaticamente. Não é necessário fazer upload manual nem criar um segundo fluxo de deploy.
- O resultado do build pode ser conferido em GitHub, na execução de verificação “Workers Builds”, ou no painel Cloudflare em **Workers & Pages → site-dr-fst-eduardo-sassi → Builds**.
- Como a `main` publica no ambiente de produção do Worker, cada commit enviado a essa branch pode ficar público assim que o build termina. Para revisar mudanças maiores antes da publicação, use uma branch e um pull request.

Documentação oficial: [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

## Domínio e publicação

O proprietário confirma que `eduardosassi.fst.br` já está conectado ao Worker e acessível no computador e no celular, inclusive em redes diferentes. Use sempre `https://eduardosassi.fst.br/` como endereço oficial em divulgação, canonicals, sitemap e links públicos. O endereço `workers.dev` permanece apenas como endereço técnico secundário. O Registro.br continua como registrador; as atualizações na branch `main` seguem pelo Cloudflare Workers Builds para o mesmo Worker.

Documentação oficial: [Cloudflare Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## SEO e indexação

- As 36 páginas HTML têm `index, follow`, canonical e Open Graph apontando para URLs limpas em `https://eduardosassi.fst.br`.
- `_redirects` define redirects permanentes 301 de cada URL `.html` para a versão limpa e encaminha `/favicon.ico` ao símbolo SVG da fisioterapia.
- `sitemap.xml` lista as 36 URLs canônicas; `robots.txt` aponta para o sitemap.
- Os links internos usam URLs limpas para evitar redirects desnecessários.
- A página inicial contém dados estruturados `Physiotherapy` com endereço e telefone confirmados, sem horário inventado.
- Próxima etapa fora do repositório: verificar a propriedade no Google Search Console e Bing Webmaster Tools, enviar o sitemap e acompanhar rastreamento/indexação. `workers.dev` conserva os canonicals do domínio oficial.

## Antes de divulgar

1. Confira se o número do WhatsApp em `config.js` — `5541992241206` — continua correto.
2. Revise endereço, CREFITO-8 333469-F, serviços, área real de atendimento, telefone e horários.
3. Confira as informações e os links do Perfil da Empresa no Google.
4. Valide metadados e indexação com as ferramentas para webmasters.
5. Teste em telas móveis e desktop, navegação por teclado e leitor de tela, e use Lighthouse ou PageSpeed Insights.
6. Considere salvar em `assets/` as fotos autorizadas, redimensionadas e comprimidas, para reduzir a dependência de URLs externas do Google.

Não coloque chaves secretas ou tokens privados no HTML/JavaScript público. Antes de ativar analytics, pixels ou outros rastreadores não essenciais, avalie a solução de consentimento e privacidade adequada.

## Identidade visual

O símbolo da fisioterapia escolhido pelo proprietário é usado em versão monocromática. A fonte é o [arquivo Physiotherapy symbol.svg no Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Physiotherapy_symbol.svg), dedicado ao domínio público pelo autor. A paleta azul e verde-água e as animações são implementadas em CSS; animações respeitam `prefers-reduced-motion`.

Este README descreve a configuração atual observada do deploy, mas não substitui a conferência do estado da zone e do Worker no painel Cloudflare.