CONFIDENCIAL | Propriedade intelectual da NeoFlip. © 2026 NeoFlip. Todos os direitos reservados.

# neoflip — guia para Claude Code

Site institucional da NeoFlip: HTML, CSS e JS estáticos, sem build e sem Cloudflare Workers. Detalhes em `README.md`.

## Comandos
`python3 -m http.server 8080` para rodar local.

## Standards NeoFlip
Este repositório adota o plugin `neoflip` (marketplace `neoflip-marketplace`, repositório `org-neoflip/neoflip-framework`, declarado em `.claude/settings.json`), que traz as skills e os agentes de engenharia. As normas e as decisões de engenharia D-ENG ficam em `docs/DECISIONS.md` do repositório `org-neoflip/neoflip-engineering-standards` (ADR-0011). Para outros agentes, como o Devin, vale o `AGENTS.md`, gerado das mesmas regras.
- Site estático; não adicionar edge/worker sem decisão explícita registrada.
- Nada sensível em `js/config.js`.
- Formulários e analytics com aviso de privacidade e consentimento (LGPD).

---
CONFIDENCIAL | Propriedade intelectual da NeoFlip. © 2026 NeoFlip. Todos os direitos reservados.
