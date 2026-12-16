# Handoff do projeto — site Dr. Fst. Eduardo Sassi

**Atualizado em:** 2026-12-16  
**Repositório:** `eduardosassi-95/site-dr-fst-eduardo-sassi`  
**Branch de publicação:** `main`  
**Idioma e mercado:** português brasileiro; Curitiba/PR, com foco no Bacacheri e consultas sobre atendimento domiciliar.

Este documento é o contexto de continuidade para outra IA ou colaborador. Leia também o [README.md](README.md), que registra a configuração e os passos de publicação no Cloudflare.

## Objetivo do site

Criar um site profissional, acessível e orientado à conversão de pacientes reais em Curitiba. O conteúdo deve ajudar pessoas que procuram fisioterapia, cuidados ortopédicos, acompanhamento pós-operatório, atendimento a pessoas idosas e fisioterapia domiciliar.

Priorizar contatos qualificados e avaliações agendadas, não volume de páginas ou visitas sem intenção de atendimento.

## Fatos confirmados sobre o profissional e o atendimento

- Nome: Eduardo Sassi Carocci.
- Profissão: fisioterapeuta.
- Registro informado pelo proprietário: CREFITO-8 333469-F.
- Endereço de atendimento presencial confirmado: Rua Costa Rica, 650, Bacacheri, Curitiba/PR.
- Atendimento domiciliar: disponibilidade deve ser confirmada para cada endereço/bairro; não prometer cobertura universal.
- Site em português brasileiro para pacientes no Brasil.
- O proprietário não paga pelo Doctoralia e não quer promovê-lo ou linká-lo como estratégia de SEO.
- Perfil da Empresa no Google: o proprietário gosta da ficha, contato e avaliações. Link compartilhado: https://share.google/H9V3lYue0SNtyVbwy.
- É permitido encaminhar pacientes à ficha do Google. Não copiar/compilar avaliações nem criar nota agregada ou estrelas próprias no site. Não inventar depoimentos.
- O proprietário autorizou usar imagens publicadas por ele no Perfil da Empresa do Google. Retrato preferido: foto de rosto com jaleco; a foto de sala pode aparecer em contexto de atendimento, nunca como logo.

**Não inventar:** formação além da já confirmada, especializações, anos de experiência, horários, preços, resultados, disponibilidade domiciliar por bairro, nome/posse de clínica ou outras credenciais. Se um dado novo for necessário, perguntar.

## Direção visual e acessibilidade

- Usar somente o símbolo de fisioterapia escolhido pelo proprietário como marca: https://upload.wikimedia.org/wikipedia/commons/a/af/Physiotherapy_symbol.svg. Versões monocromáticas são permitidas.
- Não usar outra marca, ícone ou ilustração como logo. O símbolo da fisioterapia é o elemento da animação principal.
- Manter o tema escuro aprovado, com texto claro e forte contraste. O proprietário é daltônico e considera fundos escuros com texto escuro ilegíveis.
- Não recriar modo claro nem modo de alto contraste: o proprietário pediu para removê-los.
- Animações foram aprovadas; respeitar `prefers-reduced-motion`.
- O proprietário não gostou de links sublinhados e prefere cards inteiros clicáveis, com alvos adequados a celular.
- Um homem vitruviano anatômico foi proposto e rejeitado; remover a ideia e não reintroduzir.
- Manter retrato de rosto com jaleco nas páginas “Sobre mim” e “Sobre Eduardo Sassi”. Redimensionar imagens para a dimensão necessária; o retrato foi reduzido para `w480`.

## Política editorial e de saúde

- Escrever conteúdo original, claro e útil para pacientes e familiares; pesquisar concorrentes pode ajudar a identificar lacunas, mas nunca copiar textos.
- Saúde é tema de alto impacto: basear orientações clínicas em fontes confiáveis, preferencialmente Ministério da Saúde, CONITEC, COFFITO, diretrizes clínicas e instituições reconhecidas. Linkar fontes no artigo.
- Separar informação geral de orientação individual. Não prescrever exercícios, cronogramas ou resultados garantidos sem avaliação.
- Em conteúdo de urgência, orientar o serviço adequado; WhatsApp do consultório não é canal de emergência. O guia de queda em idoso cita SAMU 192.
- Evitar páginas finas ou quase duplicadas feitas apenas para combinar palavras-chave e bairros. O site já tem cobertura ampla; aprofundar, diferenciar e atualizar páginas existentes antes de criar novas.
- Usar autoria e credenciais verdadeiras. Atualizar conteúdo quando houver motivo substantivo, sem inventar datas de revisão.

## Estratégia de SEO e conversão

- Intenções prioritárias: fisioterapia no Bacacheri/Curitiba; fisioterapia ortopédica; dor musculoesquelética; pós-operatório; próteses; cuidado de idosos; prevenção de quedas; atendimento domiciliar conforme endereço.
- Não depender de palavras-chave no domínio para ranking. O domínio comprado é `eduardosassi.fst.br`; o nome da marca e a confiança do paciente são importantes.
- A principal visibilidade local também depende de Perfil da Empresa completo e consistente, distância do paciente, relevância e destaque. Manter endereço, telefone, nome profissional e área real de atendimento coerentes entre perfil e site.
- CTAs de WhatsApp devem esclarecer disponibilidade sem prometer resultado ou cobertura. Facilitar também contato, endereço e abertura do Google Maps.
- Métricas finais devem refletir pacientes: cliques no WhatsApp/telefone/mapa, conversas qualificadas, avaliações agendadas/comparecidas e consultas orgânicas por busca/localidade. Impressões e posições são diagnósticos, não o objetivo final.
- Após o domínio entrar no ar: monitorar Google Search Console e Bing Webmaster Tools (impressões, cliques, CTR, consultas, cobertura/indexação); considerar analytics apenas com configuração de privacidade adequada.

## Estado técnico confirmado

- Site estático, HTML/CSS/JavaScript, sem framework. Arquivos principais: `index.html`, `artigos.html`, `styles.css`, `script.js`, `config.js`, `_headers`, `robots.txt`.
- Há 36 arquivos HTML na raiz (contagem da verificação de 2026-12-16).
- O Worker Cloudflare se chama `site-dr-fst-eduardo-sassi` e o endereço temporário é https://site-dr-fst-eduardo-sassi.eduardosassi.workers.dev/.
- O GitHub está conectado ao Cloudflare Workers Builds. Um commit de código em `main` foi verificado com build `Workers Builds: site-dr-fst-eduardo-sassi` concluído com sucesso em 2026-12-15. Builds da branch principal publicam automaticamente; commits na `main` devem ser tratados como publicação.
- O README estava desatualizado e chamava o projeto de Cloudflare Pages. Foi corrigido em 2026-12-16 para documentar Workers Builds e o domínio customizado.
- O proprietário prefere que alterações sejam feitas diretamente no GitHub, sem edição ou commit local. Usar a integração GitHub e registrar mudanças diretamente na `main`, salvo se uma branch de revisão for melhor para uma alteração de risco maior.
- As 36 páginas agora usam `index, follow`, canonical e `og:url` apontando para as URLs limpas de `https://eduardosassi.fst.br`. Os links internos foram ajustados para as rotas limpas.
- `sitemap.xml` lista as 36 URLs oficiais, e `robots.txt` declara sua localização. `_redirects` contém regras 301 de todas as páginas `.html` para as URLs limpas e redireciona `/favicon.ico` para o SVG de marca. Nove carregamentos quebrados de `/exit-intent.js` foram removidos: a funcionalidade de saída já está implementada em `script.js`.
- Auditoria de 2026-12-15: títulos e H1 únicos nas 36 páginas; nenhum link interno quebrado detectado. Há ressalvas/endereço padronizados repetidos, mas não páginas inteiras duplicadas. Evitar aumentar essa repetição.
- O retrato profissional pede imagem Google com largura `w480`; a foto da sala permanece em `w1265`. As imagens vêm de URLs externas do Google. Não foi medido o tamanho real transferido por rede.
- Não adicionar ou executar testes automatizados sem pedido. Auditorias de conteúdo, links e inspeções manuais são distintas de testes.

## Métricas de referência e limitações

Notas subjetivas da auditoria visual/editorial de 2026-12-15; não são métricas de ranking nem resultados de Lighthouse:

| Área | Nota de referência |
|---|---:|
| Aparência em desktop | 8,5/10 |
| Legibilidade/acessibilidade | 8/10 |
| Usabilidade e conversão | 8/10 |
| Conteúdo | 7,5/10 |
| Duplicidade e links | 8,5/10 |
| Preparação técnica de SEO | 7/10 |
| Peso/desempenho estimado | 8/10 |

A estimativa da home era cerca de 68,9 KB de HTML/CSS/JavaScript/configuração antes de compressão, excluindo logo e fotos externos. Não houve medição Lighthouse/PageSpeed nem transferência de rede. A inspeção visual foi remota em desktop; não houve renderização móvel real nem teste na sessão local Firefox/Edge. Não afirmar que essas verificações foram feitas.

## Estado do domínio e próximos passos

**Estado atualizado em 2026-12-16:** o proprietário confirma que `eduardosassi.fst.br` está conectado ao Cloudflare e já abre no celular e no computador em redes diferentes. O domínio continua registrado no Registro.br.

As mudanças de SEO estão preparadas na branch `seo/indexing-and-resource-fixes` e ainda precisam ser verificadas após o merge/publicação. O estado HTTP real de 301, 404, sitemap e canonical não foi medido por esta sessão.

Após a publicação:

1. No Cloudflare, abrir **Workers & Pages → site-dr-fst-eduardo-sassi → Settings → Domains & Routes → Add → Custom Domain** e adicionar `eduardosassi.fst.br`.
2. Aguardar DNS/certificado HTTPS e testar home, links internos, WhatsApp e páginas de conteúdo.
3. Decidir se `workers.dev` será desativado ou mantido fora do índice. Evitar duas versões indexáveis do mesmo site; considerar `X-Robots-Tag: noindex` específico em `_headers` para o host temporário ou redirecionamento.
4. Atualizar canonical e Open Graph para `https://eduardosassi.fst.br`; criar `sitemap.xml` apenas com URLs finais; atualizar `robots.txt`.
5. Retirar o `noindex` das páginas oficiais somente quando o proprietário considerar o site pronto para indexação. Se `workers.dev` permanecer ativo, preservar uma regra que mantenha esse host fora do índice.
6. Verificar a propriedade no Search Console e Bing Webmaster Tools, enviar sitemap e acompanhar indexação e consultas.
7. A partir daí, medir consultas/contactos reais e melhorar as páginas com base nos dados, mantendo o conteúdo médico responsável.

O Registro.br continua como registrador; a delegação dos nameservers ao Cloudflare não transfere a titularidade do domínio. Se houver DNSSEC ativo ou e-mail já configurado, resolver esses registros antes/depois da migração com cuidado.

## Fluxo de trabalho recomendado para a próxima IA

1. Ler este arquivo e o README antes de mudar deploy, SEO ou direção visual.
2. Conferir o estado atual do GitHub `main`, Cloudflare build e status real da zone; não tratar o relato de propagação como confirmação de ativação.
3. Continuar em português brasileiro e seguir as diretrizes acima.
4. Fazer alterações reversíveis de conteúdo/design direto no GitHub, com commits claros. Como a `main` publica automaticamente, explicar o que vai ao ar.
5. Não alterar DNS, domínio, indexação ou Perfil da Empresa sem instrução explícita e acesso adequado.
6. Depois de cada rodada, verificar links, títulos/H1, metadados, fatos/atribuições e comportamento da página que foi alterada. Não afirmar testes ou validações que não ocorreram.

