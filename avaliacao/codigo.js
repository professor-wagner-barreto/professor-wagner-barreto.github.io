/* Código de 6 letras e números que o aluno entrega ao instrutor.
   Leva só: curso, momento, número do aluno (1 a 99) e quais das 10 perguntas acertou. Nada vai para servidor.
   30 bits = 20 de dados + 10 de conferência, que acusa quase todo erro de digitação. Não é proteção contra fraude. */
(function (raiz) {
  'use strict';
  const LETRAS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', CURSOS = ['digital', 'planilhas', 'textos'];
  const mistura = (x) => { x = Math.imul(x ^ 0x5bd1e995, 0x9e3779b1); x ^= x >>> 15; x = Math.imul(x, 0x85ebca6b); return (x ^ (x >>> 13)) >>> 0; };
  const criar = ({ curso, momento, numero, acertos }) => {
    let marca = 0; acertos.forEach((certo, i) => { if (certo) marca |= 1 << i; });
    const dados = (CURSOS.indexOf(curso) << 18) | ((momento === 'depois' ? 1 : 0) << 17) | (numero << 10) | marca;
    const confere = mistura(dados) & 1023, v = ((dados ^ (mistura(confere) & 0xfffff)) * 1024) + confere;
    let s = ''; for (let i = 5; i >= 0; i--) s += LETRAS[Math.floor(v / 32 ** i) % 32];
    return s.slice(0, 3) + '-' + s.slice(3);
  };
  const ler = (texto) => {
    const s = String(texto).toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
    if (s.length !== 6) return null;
    let v = 0; for (const c of s) { const i = LETRAS.indexOf(c); if (i < 0) return null; v = v * 32 + i; }
    const confere = v % 1024, dados = Math.floor(v / 1024) ^ (mistura(confere) & 0xfffff);
    if ((mistura(dados) & 1023) !== confere) return null;
    const curso = CURSOS[dados >> 18], numero = (dados >> 10) & 127;
    if (!curso || numero < 1 || numero > 99) return null;
    return { curso, momento: (dados >> 17) & 1 ? 'depois' : 'antes', numero, acertos: Array.from({ length: 10 }, (_, i) => !!(dados & (1 << i))) };
  };
  // Número ímpar começa pela versão A e termina na B; número par faz o contrário. Assim a diferença entre as versões se compensa na turma.
  const versao = (numero, momento) => ((numero % 2 === 1) === (momento === 'antes') ? 'a' : 'b');
  raiz.WB_CODIGO = { criar, ler, versao, CURSOS };
})(typeof window === 'undefined' ? globalThis : window);
