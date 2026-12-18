# Espaço Café Cafeteria

Versão estática do site do Espaço Café, convertida para funcionar diretamente no GitHub Pages.

## Arquivos publicados

- `index.html`: marcação da página e dados estruturados;
- `styles.css`: identidade visual, responsividade e animações;
- `script.js`: menu mobile, horário de funcionamento, letreiro, detalhes do cardápio, copiar endereço/telefone e rotas;
- `assets/`: imagens locais fornecidas para o site.

## Executar localmente

```bash
python3 -m http.server 4173
```

Abra `http://127.0.0.1:4173/` no navegador.

O site não depende do runtime do Lovable para carregar imagens: os arquivos são relativos e estão dentro de `assets/`.
