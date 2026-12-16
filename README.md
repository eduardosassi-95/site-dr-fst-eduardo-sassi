# Dr. Fst. Eduardo Sassi — site

Site estático responsivo, sem framework. O repositório está conectado ao Cloudflare Workers Builds: commits na branch `main` acionam a publicação do Worker `site-dr-fst-eduardo-sassi`. O endereço atual de teste é `https://site-dr-fst-eduardo-sassi.eduardosassi.workers.dev/`.

> Para continuar o projeto com a mesma direção, público, critérios editoriais e estado técnico, leia o [guia de continuidade](HANDOFF.md).

## Estrutura

- `index.html`: conteúdo da página inicial, metadados, Open Graph e dados estruturados.
- `artigos.html` e páginas HTML na raiz: páginas de atendimento e guias para pacientes.
- `styles.css`: layout responsivo, tema escuro, animações e cards.
- `script.js`: menu, ano automático, links do WhatsApp e banner de saída.
- `config.js`: configurações públicas do site, incluindo o telefone do WhatsApp.
- `_headers`: regras de cabeçalho para os arquivos estáticos servidos pelo Cloudflare Workers.
- `robots.txt`: permite rastreamento. As páginas mantêm `noindex, follow` enquanto o endereço é de teste.
- Retrato profissional e foto da sala são imagens publicadas pelo proprietário no Perfil da Empresa do Google. O símbolo oficial da fisioterapia é a única marca.

## Publicação pelo GitHub

- A integração Cloudflare Workers Builds está conectada ao repositório e à branch `main`.
- Um commit na `main` inicia o build e a publicação do Worker automaticamente. Não é necessário fazer upload manual nem criar um segundo fluxo de deploy.
- O resultado do build pode ser conferido em GitHub, na execução de verificação “Workers Builds”, ou no painel Cloudflare em **Workers & Pages → site-dr-fst-eduardo-sassi → Builds**.
- Como a `main` publica no ambiente de produção do Worker, cada commit enviado a essa branch pode ficar público assim que o build termina. Para revisar mudanças maiores antes da publicação, use uma branch e um pull request.

Documentação oficial: [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

## Conectar o domínio eduardosassi.fst.br

O domínio continua registrado no Registro.br. O DNS será delegado ao Cloudflare, sem transferir o registro do domínio.

1. No painel Cloudflare, adicione `eduardosassi.fst.br` como um site/zone e conclua a ativação.
2. Se já houver registros DNS em uso, como e-mail, confira e replique os registros necessários antes de trocar os nameservers.
3. Copie os nameservers atribuídos pelo Cloudflare e substitua os nameservers atuais na configuração do domínio no Registro.br. Use exatamente os dois valores mostrados pelo Cloudflare.
4. Aguarde o Cloudflare indicar que a zone está ativa.
5. No Worker `site-dr-fst-eduardo-sassi`, abra **Settings → Domains & Routes → Add → Custom Domain** e adicione `eduardosassi.fst.br`.
6. Aguarde a criação do DNS e do certificado TLS pelo Cloudflare. Depois confira a página inicial, algumas páginas internas, o WhatsApp e o acesso por HTTPS no domínio novo.

O Custom Domain conecta o hostname ao mesmo Worker que recebe os deploys da `main`; assim, as atualizações pelo GitHub continuam iguais. O endereço `workers.dev` pode permanecer disponível enquanto o domínio novo é validado.

Documentação oficial: [Cloudflare Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## SEO antes do lançamento

- Enquanto o site for de teste, mantenha o `noindex`.
- Depois de validar o domínio oficial, atualize as URLs canônicas, `og:url` e as referências do site para `https://eduardosassi.fst.br`.
- Crie `sitemap.xml` usando somente as URLs oficiais e atualize `robots.txt` com a localização do sitemap.
- Retire o `noindex` das páginas oficiais apenas quando o conteúdo estiver pronto para ser indexado.
- Para evitar que o endereço temporário concorra com o oficial, mantenha `workers.dev` fora do índice (por exemplo, com `X-Robots-Tag: noindex` específico para esse hostname em `_headers`) ou desative esse hostname depois da validação.
- Verifique o domínio no Google Search Console e no Bing Webmaster Tools e envie o sitemap.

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