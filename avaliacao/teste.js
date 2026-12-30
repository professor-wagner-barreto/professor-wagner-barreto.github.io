/* Página do aluno. Endereço: /avaliacao/?curso=digital|planilhas|textos&momento=antes|depois
   As respostas ficam em sessionStorage só para sobreviver a um F5; somem ao fechar a aba. */
(function () {
  'use strict';
  const T = window.WB_TESTE, C = window.WB_CODIGO, tela = document.getElementById('tela'), GUARDA = 'wb-teste';
  const url = new URLSearchParams(location.search);
  const doLink = { curso: C.CURSOS.includes(url.get('curso')) ? url.get('curso') : '', momento: ['antes', 'depois'].includes(url.get('momento')) ? url.get('momento') : '' };
  let e = null;
  const guardar = () => { try { sessionStorage.setItem(GUARDA, JSON.stringify(e)); } catch (x) { /* sem gravação */ } };
  const limpar = () => { e = null; try { sessionStorage.removeItem(GUARDA); } catch (x) { /* nada */ } };
  try {
    const g = JSON.parse(sessionStorage.getItem(GUARDA));
    // outro link aberto na mesma aba vale mais do que o teste guardado
    if (g && T[g.curso] && (!doLink.curso || g.curso === doLink.curso) && (!doLink.momento || g.momento === doLink.momento)) e = g;
  } catch (x) { /* começa do zero */ }

  const el = (tag, props, ...filhos) => { const n = document.createElement(tag); Object.entries(props || {}).forEach(([k, v]) => (k in n ? (n[k] = v) : n.setAttribute(k, v))); n.append(...filhos); return n; };
  const mostrar = (...n) => { tela.replaceChildren(...n); scrollTo(0, 0); const f = tela.querySelector('h1, legend'); if (f) { f.tabIndex = -1; f.style.outline = 'none'; f.focus({ preventScroll: true }); } };
  const embaralhar = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const inicio = () => {
    const sel = (id, pares, valor) => { const s = el('select', { id }); s.append(el('option', { value: '' }, 'Escolha'), ...pares.map(([v, t]) => el('option', { value: v }, t))); s.value = valor; return s; };
    const curso = sel('curso', C.CURSOS.map((k) => [k, T[k].nome]), doLink.curso), momento = sel('momento', [['antes', 'Antes do curso'], ['depois', 'Depois do curso']], doLink.momento);
    const numero = el('input', { id: 'numero', type: 'text', inputMode: 'numeric', maxLength: 2, autocomplete: 'off' }), erro = el('p', { className: 'erro', role: 'alert' });
    const form = el('form', { noValidate: true },
      el('h1', {}, doLink.curso ? `Teste de ${T[doLink.curso].nome}` : 'Teste de antes e depois'),
      el('p', { className: 'sub' }, 'São 10 perguntas, em cerca de 10 minutos. Não vale nota. Serve para comparar o que a turma sabe antes e depois do curso.'));
    if (!doLink.curso) form.append(el('label', {}, 'Curso', curso));
    if (!doLink.momento) form.append(el('label', {}, 'Quando você está respondendo?', momento));
    form.append(el('label', {}, 'Seu número na turma, de 1 a 99', numero),
      el('p', { className: 'miudo' }, 'O instrutor diz qual é o seu número. Não escreva seu nome.'), erro,
      el('p', { className: 'acoes' }, el('button', { className: 'bt', type: 'submit' }, 'Começar')));
    form.onsubmit = (ev) => {
      ev.preventDefault();
      const n = /^\d{1,2}$/.test(numero.value.trim()) ? +numero.value : 0;
      erro.textContent = !curso.value ? 'Escolha o curso.' : !momento.value ? 'Escolha se é antes ou depois do curso.' : !n ? 'Digite o seu número, de 1 a 99.' : '';
      if (erro.textContent) return;
      e = { curso: curso.value, momento: momento.value, numero: n, i: 0, resp: Array(10).fill(null), ordem: Array.from({ length: 10 }, embaralhar), fim: false };
      guardar(); pergunta();
    };
    mostrar(form);
  };

  const pergunta = () => {
    const p = T[e.curso].perguntas[e.i][C.versao(e.numero, e.momento)], campo = el('fieldset', {}, el('legend', {}, p.q));
    if (p.t) {
      const t = el('table', { className: 'mini' }), cab = el('tr', {}, el('th', {}));
      p.t[0].forEach((_, c) => cab.append(el('th', { scope: 'col' }, 'AB'[c]))); t.append(cab);
      p.t.forEach((l, i) => t.append(el('tr', {}, el('th', { scope: 'row' }, String(i + 1)), ...l.map((v) => el('td', { className: typeof v === 'number' ? 'num' : '' }, String(v))))));
      campo.append(t);
    }
    const seguir = el('button', { className: 'bt', type: 'submit', disabled: e.resp[e.i] === null }, e.i === 9 ? 'Terminar' : 'Próxima');
    const opcao = (v, texto, classe) => { const r = el('input', { type: 'radio', name: 'r', value: String(v), checked: e.resp[e.i] === v }); r.onchange = () => { e.resp[e.i] = v; guardar(); seguir.disabled = false; }; return el('label', { className: 'op ' + classe }, r, el('span', {}, texto)); };
    campo.append(...e.ordem[e.i].map((k) => opcao(k, p.o[k], '')), opcao(-1, 'Ainda não sei', 'naosei'));
    const volta = el('button', { className: 'bt claro', type: 'button' }, 'Voltar');
    volta.onclick = () => { e.i--; guardar(); pergunta(); };
    const barra = el('i', {}); barra.style.width = (e.i + 1) * 10 + '%';
    const form = el('form', {}, el('p', { className: 'passo' }, `Pergunta ${e.i + 1} de 10`), el('div', { className: 'barra', 'aria-hidden': 'true' }, barra), campo, el('p', { className: 'acoes' }, ...(e.i ? [volta] : []), seguir));
    form.onsubmit = (ev) => { ev.preventDefault(); if (e.resp[e.i] === null) return; if (e.i === 9) { e.fim = true; guardar(); fim(); } else { e.i++; guardar(); pergunta(); } };
    mostrar(form);
  };

  const fim = () => {
    const acertos = e.resp.map((r) => r === 0), codigo = C.criar({ curso: e.curso, momento: e.momento, numero: e.numero, acertos });
    const copiar = el('button', { className: 'bt', type: 'button' }, 'Copiar o código');
    copiar.onclick = async () => { try { await navigator.clipboard.writeText(codigo); copiar.textContent = 'Copiado'; } catch (x) { copiar.textContent = 'Não deu para copiar. Anote o código.'; } };
    const outra = el('button', { className: 'bt claro', type: 'button' }, 'Outra pessoa vai responder'), pergunta2 = el('p', { className: 'nota', hidden: true });
    const sim = el('button', { className: 'bt', type: 'button' }, 'Já anotei'); sim.onclick = () => { limpar(); inicio(); };
    pergunta2.append('O código vai sumir desta tela. Você já anotou? ', sim); outra.onclick = () => { pergunta2.hidden = false; sim.focus(); };
    mostrar(el('h1', {}, 'Pronto! Anote o seu código'),
      el('p', { className: 'sub' }, 'Entregue este código ao instrutor antes de fechar a página. Ele não aparece de novo.'),
      el('output', { className: 'codigo' }, codigo),
      el('p', {}, `Número ${e.numero}, ${T[e.curso].nome}, ${e.momento} do curso.` + (e.momento === 'depois' ? ` Você acertou ${acertos.filter(Boolean).length} de 10.` : ' O resultado aparece depois do curso, no segundo teste.')),
      el('p', { className: 'acoes' }, copiar, outra), pergunta2);
  };

  if (!e) inicio(); else if (e.fim) fim(); else pergunta();
})();
