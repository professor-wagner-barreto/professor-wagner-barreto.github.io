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

## Piloto para instituições

- `instituicoes/`: proposta do piloto gratuito. Impressa, cabe em uma folha A4.
- `avaliacao/`: teste de antes e depois. O aluno responde 10 perguntas e recebe um código de 6 caracteres, sem nome.
- `avaliacao/turma/`: o instrutor junta os códigos e vê o relatório. Tudo fica no navegador dele. `?exemplo=1` mostra dados inventados.
- `avaliacao/perguntas.js`: as perguntas, em duas versões por assunto. Mudar a ordem invalida os códigos já entregues.
- As três páginas abrem só por link (`noindex`, sem cartão na página inicial).
