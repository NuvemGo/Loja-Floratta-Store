# Floratta Store

Site estático responsivo para a loja Floratta Store. Inclui página inicial, páginas de categorias, catálogo demonstrativo, sacola de compras e contato via WhatsApp.

## Mapa de manutenção

| Arquivo | Responsabilidade | Edição segura / cuidado |
| --- | --- | --- |
| `index.html` | Home, metadados, estilos, cards e carrinho. | Textos e conteúdo visível são editáveis; cuidado com SEO, layout responsivo e lógica do carrinho/WhatsApp. |
| `categoria.html` | Catálogos por `?categoria=novidades`, `vestidos`, `blusas`, `conjuntos` ou `calcas`. | Dados e textos podem ser ajustados; preservar nomes de parâmetros, metadados e handlers. |
| `products.js` | Dados compartilhados de categorias e produtos. | Edição segura de nomes, descrições, preços, imagens e tags; preserve IDs e nomes das categorias. |
| `assets/cookie-consent.js` | Banner/modal, persistência de preferências, Consent Mode e evento `whatsapp_click`. | **Crítico:** não alterar sem testar consentimento, carregamento de tags e links WhatsApp. |
| `assets/cookie-consent.css` | Aparência e posição do banner/modal. | Alterar com cuidado para manter contraste, foco e espaço para a ação principal no mobile. |
| `assets/legal.css` | Estilos compartilhados de páginas legais e 404. | Ajustes afetam todas essas telas; preservar legibilidade e responsividade. |
| `politica-de-privacidade/index.html` | Política de Privacidade estática. | Completar placeholders com dados verdadeiros e revisar conformidade; preservar metadados SEO. |
| `termos-de-uso/index.html` | Termos de Uso estáticos. | Completar prazos/identificação comercial e revisar conformidade; preservar metadados SEO. |
| `404.html` | Tela de erro com atalhos para páginas públicas. | Preservar `noindex`; status HTTP 404 depende da plataforma de hospedagem. |
| `netlify.toml` | Cabeçalhos de segurança, redirects e resposta 404 no Netlify. | **Crítico:** testar CSP, preview do Google e status/redirects após qualquer mudança. |
| `vercel.json` | Cabeçalhos de segurança e redirects na Vercel. | **Crítico:** JSON estrito não aceita comentários; documente sua finalidade neste README e nunca inclua comentários no arquivo. |
| `robots.txt` | Permissões de rastreamento e referência do sitemap. | Preservar liberação de páginas públicas e endereço canônico do sitemap. |
| `sitemap.xml` | URLs públicas indexáveis e datas de atualização. | Atualizar domínio/rotas conforme publicação; não listar 404 ou URLs com parâmetros. |
| `assets/logo.png`, `assets/og-image.jpg` | Identidade visual e imagem de compartilhamento. | Trocar mantendo caminhos usados pelos metadados e dimensões/proporção apropriadas. |
| `.gitignore` | Arquivos locais ignorados pelo Git. | Acrescentar apenas padrões que não ocultem conteúdo necessário à publicação. |

## Visualizar localmente

Extraia os arquivos do ZIP mantendo a pasta `assets` e abra `index.html` no navegador. Fontes, fotos, mapa e WhatsApp precisam de conexão à internet.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie o conteúdo extraído do ZIP para a raiz do repositório; não envie apenas o arquivo ZIP.
3. Em **Settings → Pages**, escolha a branch principal e a pasta raiz (`/root`) como origem.
4. Salve e aguarde a publicação do site.

Antes de divulgar, substitua os produtos, preços e imagens demonstrativos pelas informações reais da loja.

## Comentários no código

Os arquivos HTML, CSS, JavaScript, TOML, XML e TXT aceitam comentários próprios da sintaxe e identificam trechos editáveis ou sensíveis. `vercel.json` usa JSON estrito e não aceita comentários; consulte o mapa acima para entender essa configuração. Imagens são binárias, portanto sua documentação fica neste mapa e nos metadados das páginas.
