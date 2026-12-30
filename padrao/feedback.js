/* Convite para o formulário de opinião no fim dos cursos.
   ENDERECO é o link pré-preenchido do Google Forms, com {curso} no lugar do nome do curso.
   Vazio: nenhum convite aparece em curso nenhum. */
(function () {
  'use strict';
  const ENDERECO = 'https://docs.google.com/forms/d/e/1FAIpQLSeQw7-66mIbXt4CfvrY4Gt22QGgi2hKqs_HlYNftJw6uUltkw/viewform?usp=pp_url&entry.381081280={curso}';
  // Iguais às opções da pergunta "Qual curso você fez?" do formulário
  const CURSOS = {
    'planilhas-1': 'Planilhas (Excel) - Aula 1',
    'planilhas-2': 'Planilhas (Excel) - Aula 2',
    'textos-1': 'Edição de Textos (Word) - Aula 1',
    'textos-2': 'Edição de Textos (Word) - Aula 2',
    'digital-8': 'Inclusão Digital',
  };
  const CHAVE = 'wb-feedback';
  const respondeu = (id) => { try { return !!JSON.parse(localStorage.getItem(CHAVE) || '{}')[id]; } catch (e) { return false; } };
  const marcar = (id) => { try { const a = JSON.parse(localStorage.getItem(CHAVE) || '{}'); a[id] = Date.now(); localStorage.setItem(CHAVE, JSON.stringify(a)); } catch (e) { /* só deixa de lembrar */ } };
  const ativo = (id) => !!ENDERECO && !!CURSOS[id];

  const estilo = () => {
    if (document.getElementById('wbfb-css')) return;
    const s = document.createElement('style');
    s.id = 'wbfb-css';
    s.textContent = `.wbfb { box-sizing: border-box; max-width: 560px; padding: 14px 16px; border: 1px solid #b9cdea; border-radius: 8px; background: #f2f7fe; color: #18202c; font: 15px/1.45 "Source Sans 3", "Segoe UI", system-ui, Arial, sans-serif; white-space: normal; }
.cap .wbfb { margin-top: 20px; }
.wbfb b { display: block; font-size: 17px; } .wbfb p { margin: 2px 0 10px; }
.wbfb a { display: inline-block; padding: 9px 16px; border-radius: 6px; background: #1d62c9; color: #fff; font-weight: 600; text-decoration: none; } .wbfb a:hover { background: #154c9f; }
.wbfb button { margin-left: 8px; padding: 9px 12px; border: 0; border-radius: 6px; background: none; color: #1557b3; font: inherit; cursor: pointer; } .wbfb button:hover { background: #dfeafb; }
.wbfb a:focus-visible, .wbfb button:focus-visible { outline: 3px solid #1557b3; outline-offset: 2px; }
.wbfb-canto { position: fixed; right: 16px; bottom: 130px; z-index: 1400; width: min(380px, calc(100vw - 32px)); background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,.25); }
@media print { .wbfb { display: none; } }`;
    document.head.append(s);
  };
  const link = (id) => `<a href="${ENDERECO.replace('{curso}', encodeURIComponent(CURSOS[id])).replace(/"/g, '&quot;')}" target="_blank" rel="noopener" data-wbfb="${id}">Dar minha opinião</a>`;
  const TEXTO = 'São 4 perguntas rápidas, sem nome e sem e-mail. Abre em outra aba.';

  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('[data-wbfb]');
    if (a) { marcar(a.dataset.wbfb); fechar(); }
  });
  const fechar = () => { const c = document.querySelector('.wbfb-canto'); if (c) c.remove(); };

  const antes = {};
  window.WBFeedback = {
    /* bloco para a tela de progresso; '' enquanto não houver formulário */
    convite: (id) => { if (!ativo(id)) return ''; estilo(); return `<div class="wbfb"><b>O que você achou?</b><p>${TEXTO}</p>${link(id)}</div>`; },
    /* chamar a cada mudança no andamento: o aviso só aparece no momento em que o último exercício fica pronto */
    andamento: (id, completo) => {
      const terminou = completo && antes[id] === false;
      antes[id] = completo;
      if (!completo) fechar();
      if (!terminou || !ativo(id) || respondeu(id) || document.querySelector('.wbfb-canto')) return;
      estilo();
      const d = document.createElement('div');
      d.className = 'wbfb wbfb-canto'; d.setAttribute('role', 'status');
      d.innerHTML = `<b>Você terminou! O que achou?</b><p>${TEXTO}</p>${link(id)}<button type="button">Agora não</button>`;
      d.querySelector('button').onclick = fechar;
      document.body.append(d);
    },
  };
})();
