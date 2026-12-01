# VSL da Danielle no site

O deploy deste repositório é o ponto de publicação da home, do conteúdo editorial, do funil digital e da VSL. Um deploy de `out/` que não inclua a entrada do Worker deixa `/vsl` e o rastreamento indisponíveis.

- A configuração em `wrangler.jsonc` reserva apenas `/vsl` e seus subcaminhos ao Worker. As demais rotas usam a exportação estática.
- O pacote em `workers/vsl/` recupera os módulos publicados da VSL, com o mesmo CTA, o mesmo fluxo de referência e as mesmas integrações. A VPS de mídia serve o arquivo de vídeo por endereço imutável com SHA-256 no caminho. Não faça commit do vídeo ou de credenciais.
- O clique Meta depende do segredo Cloudflare `DANI_META_CTA_TOKEN`. Teste a presença da ligação na versão candidata antes de promover. As integrações privadas são declaradas como serviços, não como endpoints públicos.
- As cinco páginas editoriais e seus sitemaps ficam em `public/`. Páginas sazonais encerradas não foram republicadas.

Antes da promoção: conferir o build, testar os recursos do player e as URLs públicas da home, bio, depoimentos, primavera, 7 Dias Mais Leve e conteúdo editorial. Provar o vídeo em navegador mobile, inclusive áudio e suporte a Range. Não testar via campanha real nem disparar uma conversão em produção como teste de sanidade. Validar que o código do WhatsApp e o clique Meta seguem disponíveis.
