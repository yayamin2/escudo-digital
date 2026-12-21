# Entendimento do projeto — Escudo Digital: pausa de 60 segundos antes do Pix

[← Apresentação do projeto](../README.md)

## 1. O que motivou você a fazer esse projeto?

Escolhi enfrentar os golpes digitais de engenharia social, Pix urgente, falsa central bancária e o phishing, porque eles exploram justamente o momento em que a pessoa está com pressa ou com medo de perder a conta ou o acesso a ela. O crime patrimonial migrou para o digital, conforme a referência B1, o estelionato se consolidou como o principal crime patrimonial do país nos últimos anos, com 2.261.055 registros em 2025, crescimento de 429,8% em relação a 2018.

Minha formação em direito, com pós em direito corporativo e compliance, além da minha transição de carreira para o desenvolvimento java voltado especialmente para o mercado financeiro me fizeram pensar nesse problema de duas formas, a regra (lei) que protege e o código que pode proteger antes do prejuízo acontecer. Percebi que, entre receber a mensagem do golpe e fazer o Pix, falta uma pausa guiada que mostre, com calma, os sinais de que aquilo pode ser uma armadilha.

## 2. Qual o impacto social do seu projeto?

O projeto é para qualquer pessoa que receba uma mensagem suspeita, com atenção especial a idosos e a quem tem menos familiaridade com tecnologia e também para familiares que ajudam essas pessoas a conferir uma mensagem antes de pagar.

O que muda? Em vez da pessoa decidir sozinha e sob pressão, ela ganha 60 segundos de pausa com os sinais de risco explicados um a um, um checklist para confirmar no canal oficial do banco e um alerta pronto para enviar à família. Os exemplos fictícios prontos, incluindo uma mensagem comum sem sinais, ajudam a reconhecer o golpe antes que ele aconteça de verdade e a ajudar a vítima desses golpes a não entrarem em pânico com mensagem legítima. O Modo Treino, possui cenários simulados em formato de quiz, ajuda idosos e familiares a praticar antes do golpe de verdade.

Como pode crescer? As novas modalidades de golpe entram como novas regras, sem refazer o sistema. A mesma estrutura pode ser usada por escolas, empresas, prefeituras e instituições financeiras em campanhas de prevenção, e adaptada para outros canais  como por exemplo e-mail, SMS, redes sociais.

Como verificar o impacto? Deve-se acompanhar quantas análises são feitas, quantas pessoas completam o checklist de confirmação e relatos de usuários que evitaram um pagamento após a pausa.

## 3. Como o seu projeto funciona?

Percurso principal:
1. A pessoa cola uma mensagem suspeita ou escolhe um exemplo fictício pronto (mensagem legítima do almoço, troca de número ou golpe completo de falsa central).
2. O sistema procura sinais de engenharia social nas **10 regras** do projeto: urgência, pedido de código, link estranho, Pix para terceiro, ameaça ou bloqueio, segredo, acesso remoto, prêmio fácil, troca de número e falsa central.
3. Cada sinal encontrado é explicado em linguagem simples, e a soma dos pesos gera um nível de atenção,  **baixo (0–1 ponto), médio (2–4) ou alto (5 ou mais)**, sem afirmar que é ou não é golpe.
4. A pausa de 60 segundos apresenta um checklist para confirmar a informação no canal oficial do banco antes de qualquer pagamento, parar, não clicar, abrir o app do banco por conta própria (nunca pelo link da mensagem) e falar com uma pessoa de confiança.
5. Ao final, a pessoa pode copiar um alerta pronto para enviar à família.
6. No Modo Treino, a pessoa testa cenários simulados em formato de quiz, com placar e feedback imediato.

Exemplo real para análise (mensagem fictícia): *"Sua conta será bloqueada. Informe o codigo agora!"*, sinais de urgência, pedido de código e ameaça somam **8 pontos, atenção alta**. Já a mensagem legítima do exemplo, “Oi! Vamos almoçar amanhã às 12h perto do parque?”, resulta em 0 pontos, atenção baixa. A análise ignora acentos e maiúsculas: "código" e "codigo" são reconhecidos do mesmo jeito, porque golpista também escreve sem acento.

Tecnologias: núcleo em Java orientado a objetos (`RegraFraude`, `AnalisadorMensagem`, `DiagnosticoRisco` e `Main`), porque regras de fraude são naturalmente objetos com nome, palavras-chave, peso e explicação e novas regras entram sem alterar o analisador. Demonstração web interativa publicada na HostGator, com a mesma lógica rodando no navegador, fonte grande e linguagem simples, sem login e sem banco de dados.

Dados: nenhum dado pessoal é coletado, enviado ou guardado já que a análise acontece na própria máquina/navegador da pessoa. Os exemplos são fictícios e identificados como tal, criados a partir de padrões públicos de golpes descritos nas referências. A interface orienta apagar nomes, CPF e outros dados pessoais antes de colar uma mensagem real. O projeto nunca pede senha, código ou CPF: se uma mensagem pede isso, esse já é um dos sinais que ele aponta.

Limitações atuais: A análise é baseada em regras e palavras-chave, então pode não reconhecer golpes muito bem escritos e pode sinalizar mensagens legítimas que usem linguagem urgente. Por isso o projeto não dá veredito, ele apenas mostra os sinais e orienta a confirmação no canal oficial. Se o Pix suspeito já foi pago, a orientação é contestar no próprio banco e pedir o acionamento do Mecanismo Especial de Devolução (MED), além de registrar boletim de ocorrência [B3]. Ideias futuras: regras por canal (SMS, e-mail, redes sociais) e versão em aplicativo.

## 4. Faça o pitch do seu projeto

Descritivo com prints:

O golpe mora na pressa. "Sua conta será bloqueada em 10 minutos. Faça um Pix para a conta segura agora e não conte para ninguém." Quem recebe essa mensagem não precisa de mais um aplicativo complicado: precisa de 60 segundos de calma.

O Escudo Digital cria essa pausa. A pessoa cola a mensagem suspeita e o sistema aponta, um a um, os sinais de engenharia social, urgência, segredo, Pix para terceiro,  explicando por que cada um é perigoso, em linguagem que qualquer pessoa entende. Depois, guia a confirmação no canal oficial do banco e gera um alerta pronto para proteger a família inteira.

É prevenção acessível, transparente e escalável, novas modalidades de golpe viram novas regras, e os exemplos fictícios ensinam idosos e familiares a reconhecer a armadilha antes do prejuízo. Porque, contra o golpe, a melhor defesa é uma pausa.

![Tela inicial com exemplos fictícios](imagens/print-inicial.png)

![Diagnóstico com sinais explicados e nível de atenção](imagens/print-diagnostico.png)

![Checklist da pausa de 60 segundos e alerta para a família](imagens/print-checklist.png)

## Bibliografia

### B1 — O avanço do estelionato em um Brasil cada vez mais digital

Autor ou instituição: Fórum Brasileiro de Segurança Pública (texto adaptado da 20ª edição do Anuário Brasileiro de Segurança Pública)
Publicação: 2026
Link ou identificação da fonte: https://fontesegura.forumseguranca.org.br/o-avanco-do-estelionato-em-um-brasil-cada-vez-mais-digital/
Data de acesso: 16/12/2026
Informação utilizada: estelionato como principal crime patrimonial do país, com 2.261.055 ocorrências em 2025 e crescimento de 429,8% em relação a 2018; modalidades comuns incluem falsa central bancária, fraudes via Pix e personificação de conhecidos.
Onde foi utilizada: Pergunta 1 (motivação) e pitch.

### B2 — Prevenção a golpes no Pix e engenharia social

Autor ou instituição: Banco Central do Brasil
Publicação: campanha e materiais do Fórum Pix (2021) e Relatório de Gestão do Pix
Link ou identificação da fonte: https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Forum_Pix_Plenaria/20210413-ForumPix.pdf
Data de acesso: 16/12/2026
Informação utilizada: golpes de engenharia social envolvendo o Pix, incluindo central de atendimento falsa e clonagem de WhatsApp; orientação de conscientização e confirmação em canais oficiais.
Onde foi utilizada: Perguntas 1 e 3 (sinais de fraude e checklist).

### B3 — Mecanismo Especial de Devolução (MED) do Pix

Autor ou instituição: Banco Central do Brasil
Publicação: 2025
Link ou identificação da fonte: https://www.bcb.gov.br/content/estabilidadefinanceira/pix/MED/MED_2-0_Circuito_Pix-Dia_1.pdf
Data de acesso: 16/12/2026
Informação utilizada: existência de mecanismo para devolução de Pix em casos de fraude e a importância de acionar rapidamente a instituição financeira.
Onde foi utilizada: Pergunta 3 (orientação pós-suspeita no checklist).

### B4 — Golpe da falsa central telefônica

Autor ou instituição: FEBRABAN — Federação Brasileira de Bancos
Link ou identificação da fonte: https://portal.febraban.org.br/noticia/4471/pt-br
Data de acesso: 19/12/2026
Informação utilizada: bancos nunca pedem senhas, códigos, tokens, transferências para resolver problemas na conta nem instalação de aplicativos; orientação de encerrar o contato e procurar os canais oficiais.
Onde foi utilizada: Pergunta 3 (sinais das regras e checklist).
