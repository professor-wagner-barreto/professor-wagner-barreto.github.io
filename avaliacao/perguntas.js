/* Teste de antes e depois. Cada curso tem 5 habilidades, com 2 perguntas cada.
   Cada pergunta tem duas versões (a e b) sobre o mesmo assunto: quem responde a versão A antes do curso responde a B depois.
   A resposta certa é sempre a primeira de "o"; a página embaralha as opções.
   Mudar a ordem das perguntas ou das habilidades invalida os códigos já entregues. */
window.WB_TESTE = {
  digital: {
    nome: 'Inclusão Digital',
    habilidades: ['Computador e sistema', 'Arquivos e pastas', 'Teclado e atalhos', 'E-mail e documentos', 'Segurança'],
    perguntas: [
      { a: { q: 'Qual destes itens é um software?', o: ['O navegador de internet', 'O teclado', 'O monitor', 'A memória RAM'] },
        b: { q: 'Qual destes itens é um hardware?', o: ['A impressora', 'O editor de texto', 'O sistema operacional', 'O aplicativo do banco'] } },
      { a: { q: 'Você vai sair da mesa por cinco minutos, com programas abertos. O que fazer?', o: ['Bloquear a tela', 'Desligar o monitor', 'Diminuir todas as janelas', 'Desligar pela tomada'] },
        b: { q: 'Um programa travou e você já esperou alguns minutos. O que fazer primeiro?', o: ['Finalizar só esse programa no Gerenciador de Tarefas', 'Desligar o computador pelo botão', 'Desinstalar o programa', 'Apagar os arquivos da área de trabalho'] } },
      { a: { q: 'Você quer que o mesmo arquivo fique em duas pastas. O que fazer?', o: ['Copiar e colar na outra pasta', 'Recortar e colar na outra pasta', 'Renomear o arquivo', 'Arrastar o arquivo para a Lixeira'] },
        b: { q: 'Um arquivo está na pasta errada e deve ficar só na pasta certa. O que fazer?', o: ['Recortar e colar na pasta certa', 'Copiar e colar na pasta certa', 'Renomear o arquivo com o nome da pasta', 'Criar um atalho na pasta certa'] } },
      { a: { q: 'Você recebeu o arquivo "documentos.zip". O que ele é?', o: ['Um pacote com arquivos dentro, que precisa ser extraído', 'Uma planilha protegida', 'Um texto que só abre no celular', 'Um programa antivírus'] },
        b: { q: 'Você precisa mandar 12 arquivos em um só anexo. O que fazer?', o: ['Compactar os 12 em um arquivo .zip', 'Renomear todos com o mesmo nome', 'Tirar uma foto da tela com os arquivos', 'Mudar o final do nome de cada um para .pdf'] } },
      { a: { q: 'Você apagou um parágrafo sem querer. Qual atalho desfaz o erro?', o: ['Ctrl + Z', 'Ctrl + C', 'Ctrl + P', 'Ctrl + F'] },
        b: { q: 'Você copiou um texto e quer colocá-lo em outro lugar. Qual atalho usar?', o: ['Ctrl + V', 'Ctrl + X', 'Ctrl + A', 'Ctrl + Z'] } },
      { a: { q: 'Uma página tem uma lista enorme de produtos. Como achar um deles mais rápido?', o: ['Ctrl + F e digitar o nome', 'Ctrl + A e digitar o nome', 'Rolar a página até encontrar', 'Imprimir a lista'] },
        b: { q: 'Você está preenchendo um formulário no computador. Qual tecla leva ao próximo campo?', o: ['Tab', 'Esc', 'Shift', 'Caps Lock'] } },
      { a: { q: 'Um orçamento deve abrir igual no celular do cliente. Em qual formato enviar?', o: ['PDF', 'Arquivo do editor de texto', 'Arquivo .zip', 'Foto da tela do computador'] },
        b: { q: 'Qual programa é o mais indicado para calcular o total de vendas de cada mês?', o: ['Planilha', 'Editor de texto', 'Programa de apresentação', 'Navegador de internet'] } },
      { a: { q: 'Você vai mandar um aviso a 40 clientes, sem que um veja o endereço do outro. Onde pôr os endereços?', o: ['Em Cco', 'Em Cc', 'Em Para', 'No assunto'] },
        b: { q: 'Você responde a um cliente e sua chefe precisa apenas acompanhar, com o conhecimento dele. Onde pôr o endereço dela?', o: ['Em Cc', 'Em Cco', 'No assunto', 'No texto da mensagem'] } },
      { a: { q: 'Alguém liga dizendo ser do banco e pede o código que chegou no seu celular. O que fazer?', o: ['Não passar o código e ligar para o número oficial do banco', 'Passar o código, pois o banco já tem seus dados', 'Passar só metade do código', 'Pedir que a pessoa mande um e-mail e responder com o código'] },
        b: { q: 'Um fornecedor manda por e-mail um boleto "novo", com pressa e outra conta. O que fazer?', o: ['Confirmar pelo telefone que a empresa já tinha do fornecedor', 'Pagar logo para não atrasar', 'Responder ao próprio e-mail perguntando se é verdade', 'Ligar para o telefone escrito no boleto'] } },
      { a: { q: 'Qual destas é uma cópia de segurança de verdade?', o: ['Os arquivos também em um HD externo guardado em outro lugar', 'Os arquivos em duas pastas do mesmo computador', 'Um atalho para os arquivos na área de trabalho', 'Os arquivos com nomes diferentes na mesma pasta'] },
        b: { q: 'Qual destas é a melhor senha para um sistema novo do trabalho?', o: ['Uma frase longa, que você não usa em nenhum outro lugar', 'A mesma senha do seu e-mail, para não esquecer', 'O nome da empresa com o ano atual', 'Sua data de nascimento ao contrário'] } }
    ]
  },
  planilhas: {
    nome: 'Planilhas',
    habilidades: ['Fórmulas básicas', 'Preencher e fixar', 'Organizar dados', 'Decidir e contar', 'Buscar e resumir'],
    perguntas: [
      { a: { q: 'Qual fórmula multiplica o valor de B2 pelo de C2?', o: ['=B2*C2', '=B2xC2', 'B2*C2', '=B2:C2'] },
        b: { q: 'Qual fórmula divide o valor de B2 pelo de C2?', o: ['=B2/C2', '=B2÷C2', 'B2/C2', '=B2:C2'] } },
      { a: { q: 'Qual fórmula soma todos os valores de B2 até B5?', t: [['Mês', 'Vendas'], ['Janeiro', 100], ['Fevereiro', 120], ['Março', 90], ['Abril', 150]], o: ['=SOMA(B2:B5)', '=SOMA(B2;B5)', '=B2+B5', '=SOMA(B2/B5)'] },
        b: { q: 'Qual fórmula soma só janeiro e abril?', t: [['Mês', 'Vendas'], ['Janeiro', 100], ['Fevereiro', 120], ['Março', 90], ['Abril', 150]], o: ['=SOMA(B2;B5)', '=SOMA(B2:B5)', '=SOMA(B2-B5)', '=B2:B5'] } },
      { a: { q: 'A célula C2 tem a fórmula =A2+B2. Você a copia para C3. Como ela fica?', o: ['=A3+B3', '=A2+B2', '=B2+C2', '=A2+B3'] },
        b: { q: 'A célula B5 tem a fórmula =B2+B3. Você a copia para C5. Como ela fica?', o: ['=C2+C3', '=B2+B3', '=B3+B4', '=C5+B3'] } },
      { a: { q: 'A taxa está só em E1. Qual fórmula pode ser copiada para baixo sem perder a taxa?', o: ['=B2*$E$1', '=B2*E1', '=$B$2*E1', '=B2*E$'] },
        b: { q: 'O que o $ faz na referência $E$1?', o: ['Mantém a célula fixa quando a fórmula é copiada', 'Transforma o número em reais', 'Protege a célula com senha', 'Arredonda o valor para duas casas'] } },
      { a: { q: 'Você quer ver só os pedidos de Curitiba, sem apagar os outros. O que usar?', o: ['Filtro', 'Classificar', 'Excluir linhas', 'Mesclar células'] },
        b: { q: 'Você quer ver todos os pedidos, do maior valor para o menor. O que usar?', o: ['Classificar', 'Filtro', 'Transpor', 'Mesclar células'] } },
      { a: { q: 'Na coluna Setor, cada pessoa escreve de um jeito. Como fazer todos escolherem de uma lista?', o: ['Validação de dados', 'Formatação condicional', 'Classificar de A a Z', 'Congelar painéis'] },
        b: { q: 'Nome e sobrenome estão juntos na coluna A. Como separar em duas colunas de uma vez?', o: ['Texto para Colunas', 'Transpor', 'Mesclar células', 'Quebrar texto automaticamente'] } },
      { a: { q: 'Qual fórmula mostra "Aprovado" quando a nota em B2 é 7 ou mais?', o: ['=SE(B2>=7;"Aprovado";"Reprovado")', '=SE(B2>7;"Aprovado";"Reprovado")', '=SE(B2>=7;"Reprovado";"Aprovado")', '=SOMA(B2>=7;"Aprovado")'] },
        b: { q: 'Qual fórmula mostra "Comprar" quando o estoque em B2 é menor que 10?', o: ['=SE(B2<10;"Comprar";"OK")', '=SE(B2>10;"Comprar";"OK")', '=SE(B2<10;"OK";"Comprar")', '=SOMA(B2<10;"Comprar")'] } },
      { a: { q: 'Qual função conta quantas vendas são da região Sul?', o: ['CONT.SE', 'SOMA', 'SOMASES', 'MÉDIA'] },
        b: { q: 'Qual função soma só o valor das vendas da região Sul?', o: ['SOMASES', 'CONT.SE', 'SOMA', 'CONT.VALORES'] } },
      { a: { q: 'Você digita o código do produto e quer que o preço venha de outra tabela. Qual função usar?', o: ['PROCV ou PROCX', 'CONT.SE', 'SOMASES', 'SE'] },
        b: { q: 'Em =PROCV(A2;E2:G20;3;FALSO), o que indica o número 3?', o: ['A coluna da tabela de onde vem a resposta', 'A linha da tabela onde começa a busca', 'Quantos resultados mostrar', 'Quantas casas decimais usar'] } },
      { a: { q: 'Uma lista tem 2.000 vendas. Qual recurso mostra o total por vendedor sem escrever fórmulas?', o: ['Tabela dinâmica', 'Filtro', 'Validação de dados', 'Texto para Colunas'] },
        b: { q: 'Qual gráfico mostra melhor a evolução das vendas ao longo de 12 meses?', o: ['Linhas', 'Pizza', 'Rosca', 'Dispersão'] } }
    ]
  },
  textos: {
    nome: 'Edição de Textos',
    habilidades: ['Formatar texto', 'Página e impressão', 'Estilos e sumário', 'Elementos do documento', 'Tabelas e mala direta'],
    perguntas: [
      { a: { q: 'Como deixar um título no meio da linha, do jeito certo?', o: ['Usar Centralizar', 'Teclar espaço até chegar ao meio', 'Teclar Tab várias vezes', 'Aumentar o tamanho da letra'] },
        b: { q: 'Como deixar as duas margens do texto retas, à esquerda e à direita?', o: ['Usar Justificar', 'Usar Centralizar', 'Teclar espaço no fim de cada linha', 'Diminuir o tamanho da letra'] } },
      { a: { q: 'Antes de mudar a cor de uma palavra já digitada, o que você precisa fazer?', o: ['Selecionar a palavra', 'Salvar o documento', 'Apagar a palavra e digitar de novo', 'Clicar no fim do parágrafo'] },
        b: { q: 'Você quer uma lista de etapas em que os números se ajustam sozinhos. O que usar?', o: ['Numeração', 'Marcadores', 'Números digitados em cada linha', 'Uma caixa de texto por etapa'] } },
      { a: { q: 'Uma tabela larga não cabe na folha em pé. Qual ajuste ajuda mais?', o: ['Mudar a orientação para paisagem', 'Mudar a cor da página', 'Aumentar as margens', 'Inserir uma marca-d\'água'] },
        b: { q: 'Você quer mais espaço em branco em volta de todo o texto. Qual ajuste usar?', o: ['Aumentar as margens', 'Mudar a orientação para paisagem', 'Aumentar o zoom', 'Diminuir as margens'] } },
      { a: { q: 'O próximo capítulo deve começar em uma nova página. O que fazer?', o: ['Inserir uma quebra de página', 'Teclar Enter até mudar de página', 'Aumentar a margem de baixo', 'Criar outro documento'] },
        b: { q: 'O nome da empresa deve aparecer no alto de todas as páginas. O que usar?', o: ['Cabeçalho', 'Nota de rodapé', 'O nome digitado em cada página', 'Legenda'] } },
      { a: { q: 'Qual é a vantagem de usar o estilo Título 1 nos títulos?', o: ['Mudar todos os títulos de uma vez', 'Impedir que outra pessoa os apague', 'Corrigir a ortografia dos títulos', 'Deixar o arquivo menor'] },
        b: { q: 'Você quer que todos os subtítulos fiquem iguais e fáceis de mudar juntos. O que usar?', o: ['O mesmo estilo em todos', 'Negrito em cada um', 'Uma caixa de texto em cada um', 'Uma cor diferente em cada um'] } },
      { a: { q: 'O que o Word usa para montar um sumário automático?', o: ['Os estilos de título do texto', 'As palavras em negrito', 'As palavras em letras maiúsculas', 'A primeira linha de cada página'] },
        b: { q: 'Você acrescentou páginas e os números do sumário automático ficaram errados. O que fazer?', o: ['Atualizar o sumário', 'Digitar os números certos', 'Apagar as páginas novas', 'Mudar o tamanho da folha'] } },
      { a: { q: 'Você quer explicar um termo no fim da página, com um número ao lado dele. O que usar?', o: ['Nota de rodapé', 'Cabeçalho', 'Legenda', 'Marca-d\'água'] },
        b: { q: 'Você quer escrever "Figura 1" embaixo de uma imagem, com numeração automática. O que usar?', o: ['Legenda', 'Nota de rodapé', 'Cabeçalho', 'Hiperlink'] } },
      { a: { q: 'O documento ainda não é o final e deve mostrar "RASCUNHO" bem claro atrás do texto. O que usar?', o: ['Marca-d\'água', 'Cabeçalho', 'Cor da página', 'Legenda'] },
        b: { q: 'Ao clicar em uma palavra do documento, deve abrir um site. O que usar?', o: ['Hiperlink', 'Marca-d\'água', 'Comentário', 'Nota de rodapé'] } },
      { a: { q: 'Você tem uma carta e uma lista com 200 clientes. Como gerar uma carta com o nome de cada um?', o: ['Mala direta', 'Copiar e colar 200 vezes', 'Localizar e substituir', 'Sumário automático'] },
        b: { q: 'Em uma mala direta, o que faz o campo «Nome»?', o: ['Troca pelo nome de cada pessoa da lista', 'Mostra o nome de quem escreveu a carta', 'Guarda o nome do arquivo', 'Pede para digitar o nome ao imprimir'] } },
      { a: { q: 'Você precisa mostrar produto, quantidade e preço de 8 itens, bem alinhados. O que usar?', o: ['Tabela', 'Espaços entre as palavras', 'Lista com marcadores', 'Caixa de texto'] },
        b: { q: 'O título da tabela deve ocupar a largura das três colunas, em uma só célula. O que fazer?', o: ['Mesclar as três células', 'Excluir duas colunas', 'Aumentar a letra do título', 'Dividir a tabela'] } }
    ]
  }
};
