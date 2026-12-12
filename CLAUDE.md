CONFIDENCIAL | Propriedade intelectual da NeoFlip. © 2026 NeoFlip. Todos os direitos reservados.

# neoflip — guia para Claude Code

Site institucional da NeoFlip: HTML, CSS e JS estáticos, sem build, mais Cloudflare Workers (`workers/`, `wrangler.toml`). Detalhes em `README.md`.

## Comandos
`python3 -m http.server 8080` para rodar local; `wrangler dev` para os workers.

## Standards NeoFlip
Este repositório adota o plugin `neoflip` (marketplace `neoflip-marketplace`, repositório `org-neoflip/neoflip-framework`, declarado em `.claude/settings.json`), que traz as skills e os agentes de engenharia. As normas e as decisões de engenharia D-ENG ficam em `docs/DECISIONS.md` do repositório `org-neoflip/neoflip-engineering-standards` (ADR-0011). Para outros agentes, como o Devin, vale o `AGENTS.md`, gerado das mesmas regras.
- Aplica a skill `stack-edge-static`: TypeScript/JS no edge é a exceção prevista à stack única de backend (ADR-0006).
- Segredos só via `wrangler secret put`; nada sensível em `js/config.js`.
- Formulários e analytics com aviso de privacidade e consentimento (LGPD).

---
CONFIDENCIAL | Propriedade intelectual da NeoFlip. © 2026 NeoFlip. Todos os direitos reservados.
