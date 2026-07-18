# NicoVerse OS — guia da versão profissional cyberpunk

## Como executar

O projeto não exige instalação. Abra `index.html` ou sirva a pasta com uma extensão como Live Server.

## O que foi desenvolvido

- Interface terminal premium com grid técnico, scanlines discretas e paleta neon de alto contraste.
- Posicionamento principal: Full Stack com segurança aplicada como diferencial.
- Hero em formato de diagnóstico, resumo verificável e métricas de leitura rápida.
- `Recruiter Mode` compacta a experiência, destaca o projeto de IA de Gestos e pode ser ativado por `?mode=recruiter`.
- Seletor PT/EN com preferência persistente e suporte direto a `?lang=pt` e `?lang=en`.
- Cards de projeto orientados a problema, solução, atuação, segurança e stack.
- Laboratório interativo com quatro simulações defensivas e logs OWASP seguros.
- Stack em consoles de maturidade, com ícones SVG locais e microinterações visuais.
- Cofre de certificações com slots de imagem e fallback visual automático.
- Tema claro técnico, preferência persistente e suporte a `prefers-reduced-motion`.
- Conteúdo permanece visível quando JavaScript ou `localStorage` falham.
- Menu fecha com Escape, clique externo, navegação e retorno ao desktop.
- Filtros, laboratório, formulário e modos informam estados a tecnologias assistivas.
- Formulário possui validação, feedback de envio, honeypot e aviso sobre o Formspree.
- Dependências visuais externas removidas; imagens, bandeiras e ícones são servidos localmente.
- Perfil profissional em Markdown com arquivos próprios para português e inglês.
- Arquivo `_headers` incluído para hosts compatíveis com regras no estilo Netlify/Cloudflare Pages.

## Antes de publicar

1. Publique esta versão no domínio configurado; o endereço público antigo ainda pode servir uma versão anterior até o novo deploy.
2. Configure proteção contra spam e limites no painel do Formspree.
3. Se o host não reconhecer `_headers`, copie essas regras para a configuração de headers da plataforma.
4. Quando houver URLs públicas de verificação, adicione-as aos cards das certificações.

## Testes recomendados

- Teclado: Tab, Shift+Tab, Enter, Espaço e Escape.
- Viewports: 320, 375, 768, 1024 e 1440 px.
- Zoom do navegador: 200%.
- Lighthouse mobile: Performance >= 90 e Accessibility >= 95.
- axe: zero violações críticas ou sérias.
- Formulário: sucesso, erro de rede, validação e tentativa de spam.

## Link direto para recrutadores

Depois de publicar, compartilhe:

`https://nicoverse.netlify.app/?mode=recruiter&lang=pt`

Versão em inglês:

`https://nicoverse.netlify.app/?mode=recruiter&lang=en`

Use `?mode=full` para ignorar uma preferência de Recruiter Mode salva anteriormente.
