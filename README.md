# NeoFlip

Site institucional da NeoFlip: consultoria estratégica de cloud, FinOps e governança, e as plataformas SaaS próprias FlipOps (FinOps multicloud) e FlipGuard (GRC e segurança da informação), para empresas de qualquer porte e com uma ou várias clouds.

> Turning technology into value

## Estrutura

```
index.html        página única (HTML semântico, responsiva)
css/              styles.css (estilos) e fonts.css (Inter e Sora, auto-hospedadas)
js/               main.js (interações) e config.js (dados de contato)
img/              logo, ícones, telas da demonstração e imagem de compartilhamento
fonts/            arquivos woff2
```

Sem etapa de build e sem dependências externas: basta servir os arquivos estáticos.

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

## Configurar contatos

Edite `js/config.js` (e-mail, telefone, LinkedIn). Enquanto os valores estiverem entre `[colchetes]`, o site mostra "a definir" e o formulário avisa que o canal ainda está sendo configurado.

## Observações de conteúdo

- As telas das plataformas FlipOps e FlipGuard são das demonstrações, com **dados simulados**; as duas estão em desenvolvimento.
- As telas do FlipOps vêm de uma demonstração com um grupo fictício ("Grupo Exemplo") e as do FlipGuard, de uma organização fictícia ("NeoFlip demo"); o site é genérico e não cita clientes. Produtos internos (NeoFlip Hub, neoflip-framework) não aparecem no site.
- As marcas de terceiros citadas pertencem aos respectivos titulares e a menção não indica parceria.

## Publicação

Por ser um site estático, pode ser publicado no GitHub Pages (Settings > Pages > Deploy from a branch > `main` / root), na Vercel, no Netlify ou em qualquer hospedagem estática. Em repositórios privados, o GitHub Pages exige plano pago.
