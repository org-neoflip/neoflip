CONFIDENCIAL | Propriedade intelectual da NeoFlip. © 2026 NeoFlip. Todos os direitos reservados.

# neoflip: regras para agentes (Claude Code, Devin e outros)

Arquivo GERADO de `normas/regras-essenciais.md` do repositório de standards: não edite aqui. O detalhe está nos documentos de `normas/` e nas ADRs do repositório `org-neoflip/neoflip-engineering-standards`.

## Antes de começar
- Leia o `README.md` e o `CLAUDE.md` do repositório e as decisões D-ENG em `docs/DECISIONS.md` do repositório de standards.
- Divergir de uma regra exige ADR. Nunca divirja em silêncio.

## Regras
1. **Git:** `main` protegida; tudo entra por Pull Request revisado pelo outro sócio. Sem push direto e sem `--force`. Um PR por intenção; PR gerado por IA traz o que mudou, por quê, como testar e riscos.
2. **Pronto:** lint e testes passam; teste para todo comportamento novo; teste de isolamento para toda tabela nova; docs e `.env.example` atualizados (`normas/baseline.md`).
3. **Segredos e dados:** nenhum segredo, dado pessoal real ou dado de cliente no repositório. Configuração só por variável de ambiente.
4. **Backend:** Python 3.12 e FastAPI (`normas/stack-python-api.md`). SQL sempre parametrizado.
5. **Banco e multi-tenant:** PostgreSQL com `org_id` em toda tabela de negócio e RLS (`normas/dados-multitenancy.md`).
6. **Segurança e identidade:** `normas/seguranca-guardrails.md` e `normas/seguranca-identidade.md` (RBAC por `require`, CSRF em escrita, auditoria de escrita).
7. **Frontend:** React, TypeScript e Vite; design system `@org-neoflip/ui` e gráficos `@org-neoflip/charts`; nunca importe `@mui/*`, `@emotion/*` nem `recharts` direto, e nenhuma cor hex em tela; o build do produto deve ter uma guarda que falhe nisso (`normas/stack-react-web.md`).
8. **Design system:** cores, espaços e raios só por token; temas Automático, Claro e Escuro; WCAG 2.2 AA; ícones só Lucide; vidro só em navegação e camadas flutuantes (`normas/design-system/regras.md` e `tokens.json`).
9. **Idioma:** código em inglês; interface e documentação em português. Todo `.md` leva a linha de confidencialidade da NeoFlip.
10. **Entrega:** implantação e portabilidade conforme `normas/entrega-aws.md`.

---
CONFIDENCIAL | Propriedade intelectual da NeoFlip. © 2026 NeoFlip. Todos os direitos reservados.
