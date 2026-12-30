# Cursos do Prof. Wagner Barreto

Página inicial publicada em https://professor-wagner-barreto.github.io/ (GitHub Pages, sem build).
Cada curso ou atividade fica em um repositório próprio da organização, servido em uma subpasta:

- Planilhas: /excel/ (repo `excel`)
- Inclusão Digital: /inclusao-digital/ (repo `inclusao-digital`)
- Atividade de Raciocínio Lógico (jogo): /raciocinio-logico/ (repo `raciocinio-logico`)

Para incluir um novo curso ou atividade, crie o repositório, ative o Pages e acrescente um cartão em `index.html`.

## Padrão visual (`padrao/`)

Usado pela home e por todos os cursos, pelo endereço `/padrao/`:

- `base.css`: fonte, cores, barra do topo, ajustes de leitura e rodapé. A cor do curso vem de `data-curso` no `<html>` (`planilhas`, `textos`, `logica`, `digital`).
- `pagina.css`: home e páginas de apresentação dos cursos.
- `padrao.js`: tamanho da letra, fundo claro ou escuro e andamento das aulas. Cada aula grava `localStorage['wb-andamento'][id] = { ok, n, onde, em }`.
- `feedback.js`: convite para o formulário de opinião no fim dos cursos. Só aparece quando `ENDERECO` tem o link do Google Forms; os nomes em `CURSOS` precisam ser iguais às opções do formulário.
- `fontes/`: Source Sans 3, licença SIL OFL 1.1.

Ao mudar um desses arquivos, suba o `?v=` nas páginas que o usam. Curso novo: criar a cor em `base.css` e a ilustração em `padrao/<curso>.svg`.
