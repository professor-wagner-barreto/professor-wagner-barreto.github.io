/* Relatório da turma. Tudo neste navegador: localStorage['wb-turmas'] = [{ inst, nome, curso, codigos }]. */
(function () {
  'use strict';
  const T = window.WB_TESTE, C = window.WB_CODIGO, $ = (id) => document.getElementById(id), GUARDA = 'wb-turmas';
  const exemplo = new URLSearchParams(location.search).get('exemplo') === '1';
  const vazia = () => ({ inst: '', nome: '', curso: 'digital', codigos: '' });
  let turmas = [], atual = 0, mostraAlunos = false;

  if (exemplo) {
    // dados inventados, sempre iguais: acertos de antes e de depois de 12 alunos
    const A = [[1, 0x01b, 0x1ff], [2, 0x0c9, 0x3df], [3, 0x013, 0x0fb], [4, 0x151, 0x3f7], [5, 0x003, 0x15f], [6, 0x2d9, 0x3ff], [7, 0x111, 0x1bb], [8, 0x049, 0x2fb], [9, 0x25b, 0x25b], [10, 0x011, 0x0f7], [11, 0x0d3, 0x3db], [12, 0x141, 0x1f9]];
    const bits = (m) => Array.from({ length: 10 }, (_, i) => !!(m & (1 << i)));
    turmas = [{ inst: 'Instituição de exemplo', nome: 'Turma de exemplo', curso: 'digital', codigos: A.flatMap(([numero, a, d]) => [C.criar({ curso: 'digital', momento: 'antes', numero, acertos: bits(a) }), C.criar({ curso: 'digital', momento: 'depois', numero, acertos: bits(d) })]).join('\n') }];
    $('aviso-exemplo').hidden = false;
  } else {
    try { const g = JSON.parse(localStorage.getItem(GUARDA)); if (Array.isArray(g)) turmas = g.filter((t) => t && T[t.curso]).map((t) => ({ ...vazia(), ...t })); } catch (x) { /* começa vazio */ }
    if (!turmas.length) turmas = [vazia()];
  }
  let semGravar = false;
  const guardar = () => { if (exemplo) return; try { localStorage.setItem(GUARDA, JSON.stringify(turmas)); semGravar = false; } catch (x) { semGravar = true; } };
  const el = (tag, props, ...filhos) => { const n = document.createElement(tag); Object.entries(props || {}).forEach(([k, v]) => (k in n ? (n[k] = v) : n.setAttribute(k, v))); n.append(...filhos); return n; };
  const num = (x) => x.toLocaleString('pt-BR', { maximumFractionDigits: 1 }), pct = (x) => Math.round(x * 100) + '%';
  const media = (l) => l.reduce((s, x) => s + x, 0) / l.length, soma = (a) => a.filter(Boolean).length;

  const lerCodigos = (t) => {
    const antes = new Map(), depois = new Map(), avisos = [];
    // um por linha; vírgula e ponto e vírgula também separam
    t.codigos.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean).forEach((s) => {
      const r = C.ler(s);
      if (!r) { avisos.push(`“${s.slice(0, 30)}” não é um código válido. Confira com o aluno.`); return; }
      if (r.curso !== t.curso) { avisos.push(`“${s}” é do curso ${T[r.curso].nome} e ficou de fora.`); return; }
      const m = r.momento === 'antes' ? antes : depois;
      if (m.has(r.numero) && String(m.get(r.numero)) !== String(r.acertos)) avisos.push(`O número ${r.numero} tem dois códigos diferentes de ${r.momento} do curso. Vale o último da lista.`);
      m.set(r.numero, r.acertos);
    });
    return { antes, depois, avisos };
  };

  const relatorio = () => {
    const t = turmas[atual], { antes, depois, avisos } = lerCodigos(t), R = $('relatorio'), pares = [...antes.keys()].filter((n) => depois.has(n)).sort((a, b) => a - b);
    const conf = $('conferencia'); conf.replaceChildren();
    if (antes.size || depois.size) conf.append(el('p', { className: 'miudo' }, `Lidos: ${antes.size} de antes e ${depois.size} de depois.`));
    const so = [...antes.keys()].filter((n) => !depois.has(n)), soD = [...depois.keys()].filter((n) => !antes.has(n));
    if (depois.size && so.length) avisos.push(`Falta o teste de depois do número: ${so.sort((a, b) => a - b).join(', ')}.`);
    if (soD.length) avisos.push(`Falta o teste de antes do número: ${soD.sort((a, b) => a - b).join(', ')}.`);
    if (semGravar) avisos.push('Este navegador não está salvando. Copie os códigos antes de fechar a página.');
    if (avisos.length) conf.append(el('ul', {}, ...avisos.map((a) => el('li', {}, a))));

    R.replaceChildren();
    const titulo = el('h2', {}, 'Resultado: ' + (t.nome || 'turma sem nome'));
    if (!pares.length) {
      R.append(titulo, el('p', { className: 'sub' }, antes.size && !depois.size ? `O teste de antes está registrado para ${antes.size} ${antes.size === 1 ? 'aluno' : 'alunos'}. A comparação aparece quando chegarem os códigos de depois do curso.` : 'O resultado aparece quando houver códigos de antes e de depois do mesmo aluno.'));
      return;
    }
    const a = pares.map((n) => soma(antes.get(n))), d = pares.map((n) => soma(depois.get(n))), dif = pares.map((_, i) => d[i] - a[i]);
    const mais = dif.filter((x) => x > 0).length, igual = dif.filter((x) => x === 0).length, menos = dif.filter((x) => x < 0).length, casa = (x) => Math.round(x * 10) / 10, ganho = casa(media(d)) - casa(media(a)); // das médias arredondadas, para a conta bater na tela
    R.append(titulo);
    if (exemplo) R.append(el('p', { className: 'erro' }, 'Exemplo com dados inventados. Não é resultado de uma turma real.'));
    R.append(el('p', { className: 'sub' }, [t.inst, 'Curso de ' + T[t.curso].nome, `${pares.length} ${pares.length === 1 ? 'aluno respondeu' : 'alunos responderam'} aos dois testes`].filter(Boolean).join(' · ')));
    const numeros = [['Média antes, de 10', num(media(a))], ['Média depois, de 10', num(media(d))], ['Diferença, em acertos', (ganho > 0 ? '+' : '') + num(ganho).replace('-', '−')]];
    R.append(el('dl', { className: 'numeros' }, ...numeros.map(([r, v]) => el('div', {}, el('dt', {}, r), el('dd', {}, v)))));
    R.append(el('p', { style: 'margin-top:14px' }, `Acertaram mais no segundo teste: ${mais}. Ficaram iguais: ${igual}. Acertaram menos: ${menos}.`));

    R.append(el('h3', { className: 'rot' }, 'Acertos por habilidade'));
    T[t.curso].habilidades.forEach((h, i) => {
      const taxa = (m) => media(pares.map((n) => (m.get(n)[2 * i] + m.get(n)[2 * i + 1]) / 2)), x = taxa(antes), y = taxa(depois);
      const par = el('div', { className: 'par' });
      [['Antes', x, ''], ['Depois', y, 'dep']].forEach(([r, v, c]) => { const b = el('i', { className: c, 'aria-hidden': 'true' }); b.style.setProperty('--p', pct(v)); par.append(el('span', {}, r), b, el('span', {}, pct(v))); });
      R.append(el('div', { className: 'hab' }, el('b', {}, h), par));
    });

    const lista = el('table', { className: 'alunos' }, el('tr', {}, ...['Número', 'Antes', 'Depois', 'Diferença'].map((x) => el('th', { scope: 'col' }, x))), ...pares.map((n, i) => el('tr', {}, el('td', {}, String(n)), el('td', {}, String(a[i])), el('td', {}, String(d[i])), el('td', {}, dif[i] > 0 ? '+' + dif[i] : String(dif[i]).replace('-', '−')))));
    const marca = el('input', { type: 'checkbox', checked: mostraAlunos }), alunos = el('div', { hidden: !mostraAlunos }, lista);
    marca.onchange = () => { mostraAlunos = marca.checked; alunos.hidden = !mostraAlunos; };
    R.append(el('h3', { className: 'rot nao-imprime' }, 'Por aluno'), el('label', { className: 'caixa nao-imprime' }, marca, 'Mostrar o resultado de cada número, na tela e na impressão'), alunos);

    R.append(el('h3', { className: 'rot' }, 'Como ler este resultado'), el('p', { style: 'max-width:78ch' },
      (pares.length < 15 ? 'A turma é pequena: um ou dois alunos mudam bastante a média. ' : '') +
      'Cada habilidade tem só 2 perguntas por teste, então use essas barras como indício. A diferença mostra o que mudou entre os dois testes, mas não prova sozinha que o curso foi a única causa.'));
    const imp = el('button', { className: 'bt', type: 'button' }, 'Imprimir ou salvar em PDF'); imp.onclick = () => print();
    R.append(el('p', { className: 'acoes nao-imprime' }, imp));
  };

  const lista = () => { $('turmas').replaceChildren(...turmas.map((t, i) => el('option', { value: String(i) }, (t.nome || 'Turma sem nome') + ' · ' + T[t.curso].nome))); $('turmas').value = String(atual); };
  const links = () => ['antes', 'depois'].forEach((m) => { const l = $('l-' + m); l.href = `${location.origin}/avaliacao/?curso=${turmas[atual].curso}&momento=${m}`; l.textContent = l.href; });
  const abrir = () => { const t = turmas[atual]; $('inst').value = t.inst; $('nome').value = t.nome; $('curso').value = t.curso; $('codigos').value = t.codigos; $('confirma').hidden = true; lista(); links(); relatorio(); };

  $('curso').append(...C.CURSOS.map((k) => el('option', { value: k }, T[k].nome)));
  ['inst', 'nome', 'curso', 'codigos'].forEach((k) => $(k).addEventListener('input', () => { turmas[atual][k] = $(k).value; guardar(); lista(); links(); relatorio(); }));
  $('turmas').onchange = () => { atual = +$('turmas').value; abrir(); };
  $('nova').onclick = () => { turmas.push({ ...vazia(), inst: turmas[atual].inst, curso: turmas[atual].curso }); atual = turmas.length - 1; guardar(); abrir(); $('nome').focus(); };
  $('apagar').onclick = () => { $('confirma').hidden = false; $('apagar-nao').focus(); };
  $('apagar-nao').onclick = () => { $('confirma').hidden = true; };
  $('apagar-sim').onclick = () => { turmas.splice(atual, 1); if (!turmas.length) turmas = [vazia()]; atual = 0; guardar(); abrir(); };
  document.querySelectorAll('[data-copia]').forEach((b) => { const texto = b.textContent; b.onclick = async () => { const o = $(b.dataset.copia); try { await navigator.clipboard.writeText(o.value === undefined ? o.textContent : o.value); b.textContent = 'Copiado'; } catch (x) { b.textContent = 'Não deu para copiar'; } setTimeout(() => { b.textContent = texto; }, 2000); }; });
  abrir();
})();
