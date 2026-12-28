/* Padrão WBarreto: ajustes de leitura (letra e tema) e andamento das aulas.
   Carregar no <head>, sem defer, para a página já abrir com o ajuste do aluno.
   Cada aula grava o próprio andamento em localStorage['wb-andamento'][id] = { ok, n, onde, em }. */
(function () {
  'use strict';
  const raiz = document.documentElement;
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sem gravação: vale só nesta página */ } };

  // ---------- letra e tema ----------
  let letra = Math.min(2, Math.max(0, parseInt(ler('wb-letra'), 10) || 0));
  let escuro = ler('wb-tema') === 'escuro';
  const semTema = raiz.hasAttribute('data-sem-tema');
  const aplicar = () => { raiz.dataset.letra = letra; if (escuro && !semTema) raiz.dataset.tema = 'escuro'; else delete raiz.dataset.tema; };
  aplicar();

  const ajustes = (el) => {
    el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Ajustes de leitura');
    const novo = (rotulo, f) => { const b = document.createElement('button'); b.type = 'button'; b.title = rotulo; b.setAttribute('aria-label', rotulo); b.onclick = () => { f(); aplicar(); pintar(); }; el.append(b); return b; };
    const muda = (d) => () => { letra = Math.min(2, Math.max(0, letra + d)); gravar('wb-letra', letra); };
    const menos = novo('Diminuir a letra', muda(-1)), mais = novo('Aumentar a letra', muda(1));
    menos.textContent = 'A−'; mais.textContent = 'A+';
    const tema = semTema ? null : novo('', () => { escuro = !escuro; gravar('wb-tema', escuro ? 'escuro' : 'claro'); });
    const pintar = () => {
      menos.disabled = letra === 0; mais.disabled = letra === 2;
      if (tema) { tema.textContent = escuro ? 'Claro' : 'Escuro'; tema.title = escuro ? 'Usar fundo claro' : 'Usar fundo escuro'; tema.setAttribute('aria-label', tema.title); }
    };
    pintar();
  };

  // ---------- andamento ----------
  // Trabalho salvo antes de existir o andamento: sabemos que há algo, mas não quanto.
  const ANTIGO = { 'planilhas-1': 'simulador-planilhas-aula1', 'planilhas-2': 'simulador-planilhas-aula2', 'textos-1': 'simulador-texto-aula1', 'textos-2': 'simulador-texto-aula2' };
  const andamento = () => { try { const a = JSON.parse(ler('wb-andamento') || '{}'); return a && typeof a === 'object' ? a : {}; } catch (e) { return {}; } };
  const valido = (x) => !!x && x.ok >= 0 && x.n > 0 && x.ok <= x.n;

  const mostrar = () => {
    const A = andamento();
    let ultimo = null;
    document.querySelectorAll('[data-andamento]').forEach((el) => {
      const id = el.dataset.andamento, x = A[id], ir = el.querySelector('[data-ir]'), barra = el.querySelector('.anda');
      if (barra) barra.remove();
      const comecou = valido(x) ? x.ok > 0 : !!(ANTIGO[id] && ler(ANTIGO[id]));
      if (ir) { if (!ir.dataset.texto) ir.dataset.texto = ir.textContent; ir.textContent = valido(x) && x.ok === x.n ? 'Rever' : comecou ? 'Continuar' : ir.dataset.texto; }
      if (!valido(x) || !x.ok) return;
      const d = document.createElement('span'), t = document.createElement('i'), s = document.createElement('span');
      d.className = 'anda'; t.style.setProperty('--p', Math.round((x.ok / x.n) * 100) + '%'); t.setAttribute('aria-hidden', 'true');
      s.textContent = x.ok === x.n ? `Aula completa: ${x.n} de ${x.n}` : `${x.ok} de ${x.n} exercícios feitos`;
      d.append(t, s); (el.querySelector('[data-barra]') || el).append(d);
      if (x.ok < x.n && (!ultimo || x.em > ultimo.x.em)) ultimo = { x, el };
    });
    const r = document.querySelector('[data-retoma]');
    if (!r) return;
    r.hidden = !ultimo;
    if (!ultimo) return;
    r.querySelector('b').textContent = 'Continue de onde parou: ' + ultimo.el.dataset.nome;
    r.querySelector('span').textContent = `${ultimo.x.ok} de ${ultimo.x.n} exercícios feitos` + (ultimo.x.onde ? `. A última tela aberta foi “${ultimo.x.onde}”.` : '.');
    r.querySelector('a').href = ultimo.el.getAttribute('href') || ultimo.el.querySelector('a[href]').href;
  };
  const iniciar = () => { document.querySelectorAll('[data-ajustes]').forEach(ajustes); mostrar(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  addEventListener('pageshow', (e) => { if (e.persisted) mostrar(); }); // voltou da aula pelo botão do navegador
})();
