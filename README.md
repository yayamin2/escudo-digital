# Escudo Digital — pausa de 60 segundos antes do Pix

**Hackathon de Natal — Papo de Dev RJ · 2026**

**Tema:** Segurança Pública

**Participante:** Yasmin Moreno Mendes

**Área de atuação:** Desenvolvimento Java (back-end) 

**Formato da entrega:** Aplicação web interativa com núcleo em Java

**Pitch:** Descritivo completo com prints no documento complementar

**Perfil para divulgação em caso de premiação:** https://www.linkedin.com/in/yasminmorenomendes

**O golpe mora na pressa. O Escudo Digital cria a pausa.**

A pessoa cola uma mensagem suspeita que ela recebeu (ou escolhe um exemplo fictício) e o sistema aponta, **um a um**, os sinais de engenharia social escondidos nela, urgência, pedido de código, falsa central, Pix para terceiro, explicando em linguagem simples por que cada sinal é perigoso. Depois, guia um checklist de 60 segundos para confirmar tudo no **canal oficial do banco** antes de qualquer pagamento e gera um alerta pronto para enviar à família.

> O Escudo Digital **não dá veredito** ("é golpe" / "não é golpe"). Ele mostra os sinais, apresenta um nível de atenção e orienta a confirmação no canal oficial. Quem decide é a pessoa, com calma e informação.

## Acesso à entrega

**Demonstração publicada no GitHub Pages:** https://yayamin2.github.io/escudo-digital/

**Código-fonte:** https://github.com/yayamin2/escudo-digital/tree/main/src

**Demonstração web no repositório:** https://github.com/yayamin2/escudo-digital/tree/main/web

**Entendimento do projeto (motivação, impacto, funcionamento e pitch):** [docs/perguntas-projeto.md](docs/perguntas-projeto.md)

![Tela inicial do Escudo Digital com exemplos fictícios](docs/imagens/print-inicial.png)

## Versão entregue

**Identificação da versão:** https://github.com/yayamin2/escudo-digital/tree/v1.0-entrega

A tag `v1.0-entrega` marca exatamente o commit final enviado, também identificado no e-mail de submissão. A versão enviada será preservada, sem alterações, e o repositório permanecerá acessível à organização de 21 a 25/12/2026, inclusive.

## Por que esse projeto

O estelionato se consolidou como o principal crime patrimonial do Brasil, em 2025 foram **2.261.055 ocorrências**, crescimento de **429,8%** em relação a 2018, segundo o 20º Anuário Brasileiro de Segurança Pública (FBSP) [1]. Grande parte desses golpes não quebra senha nenhuma, ela convence a própria vítima, com pressa e medo, a fazer o Pix.

Entre receber a mensagem do golpe e pagar, falta uma coisa extremamente simples, **uma pausa guiada**. É isso que o Escudo Digital faz, pensando principalmente para os idosos, em quem tem menos familiaridade com tecnologia e nos familiares que ajudam essas pessoas a conferir uma mensagem antes de pagar.

## Funcionalidades e resultados

1. A pessoa cola uma mensagem suspeita ou escolhe um **exemplo fictício** pronto (falsa central, Pix urgente, prêmio fácil).
2. O analisador procura sinais de engenharia social nas **10 regras** do projeto.
3. Cada sinal encontrado aparece **explicado em linguagem simples**, e a soma dos pesos gera um nível de atenção, **baixo, médio ou alto**.
4. A **pausa de 60 segundos** apresenta o checklist de parar, não clicar, abrir o app do banco por conta própria (nunca pelo link da mensagem), falar com uma pessoa de confiança e só pagar depois de confirmar no canal oficial.
5. Ao final, a pessoa copia um **alerta pronto para a família**, para proteger quem ela ama também.
6. No **Modo Treino**, a pessoa testa cenários simulados em formato de quiz com placar e feedback imediato.

![Diagnóstico com os sinais explicados](docs/imagens/print-diagnostico.png)

![Checklist da pausa de 60 segundos e alerta para a família](docs/imagens/print-checklist.png)

### Exemplo real de análise (mensagem fictícia)

Mensagem analisada: *"Sua conta será bloqueada. Informe o codigo agora!"*

Sinais encontrados: **Urgência** + **Pedido de código** + **Ameaça ou bloqueio** = **8 pontos → atenção ALTA**, com a explicação de cada sinal e o checklist da pausa em seguida. Já uma mensagem comum, sem sinais, resulta em **0 pontos → atenção BAIXA**.

A análise ignora acentos e maiúsculas: "código" e "codigo" são reconhecidos do mesmo jeito, porque golpista também escreve sem acento.

## Como o risco é calculado

Cada regra tem um peso conforme a gravidade do sinal. A pontuação final é a soma dos pesos dos sinais encontrados:

| Pontuação | Nível de atenção |
|---|---|
| 0–1 | Baixo |
| 2–4 | Médio |
| 5 ou mais | Alto |

## Tecnologias utilizadas

- **Java (orientação a objetos)** — núcleo do projeto em `src/`, em 4 classes:
  - `RegraFraude` — a fichinha de cada sinal (nome, palavras-chave, peso e explicação);
  - `AnalisadorMensagem` — o detetive que procura os sinais na mensagem (com normalização de acentos e maiúsculas);
  - `DiagnosticoRisco` — o laudo, que soma os pesos, define o nível de atenção, monta o checklist da pausa e o alerta para a família;
  - `Main` — a recepção: recebe a mensagem, cadastra as 10 regras e mostra o resultado.
- **HTML/CSS/JavaScript** — demonstração web em `web/` publicada no GitHub Pages, espelhando as mesmas 10 regras e faixas de risco rodando no navegador (porque hospedagem estática não executa JVM diretamente), com fonte grande, alto contraste e linguagem simples. Sem login, sem banco de dados e sem envio de dados para terceiros.
- **Uso de IA declarado**, conforme as regras do Hackathon de Natal Papo de Dev RJ, a IA auxiliou na pesquisa de fontes, na revisão do código e na documentação.

Novas modalidades de golpe entram como **novas regras**, sem refazer o sistema, é assim que o projeto escala, a mesma estrutura pode ser usada por escolas, empresas, prefeituras e instituições financeiras em campanhas de prevenção, e adaptada para e-mail, SMS e redes sociais, assim ajudando as pessoas a evitarem cairem em golpes e também as conscientizando sobre os tipos de mensagens que elas podem receber dos criminosos.

## Como executar e testar

### 1. Front-end (navegador)

Abra a demonstração publicada no GitHub Pages ou o arquivo `web/index.html` diretamente no navegador para testar o dashboard, a pausa de 60s e o modo treino. Se preferir servir localmente:

```
cd web
python -m http.server 8080
```

Depois acesse `http://localhost:8080`.

### 2. Núcleo em Java (IDE ou terminal)

1. Clone o repositório e abra o projeto no IntelliJ IDEA (ou outra IDE Java).
2. Execute a classe `Main` em `src/`.
3. Cole a mensagem suspeita quando o programa pedir e veja os sinais, o nível de atenção, o checklist e o alerta.

Ou compile e execute pelo terminal:

```
javac -d out $(find src -name "*.java")
java -cp out Main
```

Para testar sem pensar em exemplo, use a mensagem fictícia: `Sua conta será bloqueada. Informe o codigo agora!`

## Percurso para avaliação

1. Abra a demonstração no GitHub Pages.
2. Clique em um exemplo fictício, como **Golpe completo**, ou cole a mensagem fictícia `Sua conta será bloqueada. Informe o codigo agora!` e analise.
3. Confira os sinais encontrados, cada um explicado, e o nível de atenção alto.
4. Abra a **Pausa de 60 segundos** e percorra o checklist de confirmação no canal oficial.
5. Veja o alerta pronto para a família e teste o **Modo Treino** com os cenários simulados.
6. Para conferir a construção, leia as 4 classes Java em `src/` e execute a `Main` com a mesma mensagem fictícia.

Todos os exemplos da demonstração são fictícios e identificados como tal.

## Configuração e variáveis de ambiente

Não se aplica: o projeto não usa variáveis de ambiente, senhas, tokens, chaves de API nem qualquer credencial.

## Organização do projeto

```
README.md
docs/
  perguntas-projeto.md
  imagens/
    print-inicial.png
    print-diagnostico.png
    print-checklist.png
src/
  RegraFraude.java
  AnalisadorMensagem.java
  DiagnosticoRisco.java
  Main.java
web/
  index.html
  style.css
  app.js
```

## Documentação complementar

Consulte o documento de [entendimento do projeto](docs/perguntas-projeto.md), com as respostas às quatro perguntas obrigatórias (motivação, impacto social, funcionamento e pitch), além da bibliografia com as fontes que fundamentam as informações apresentadas.

Certificado de participação no Hackathon de Natal Papo de Dev RJ (1ª edição), pelo projeto Escudo Digital, tema Segurança Pública: [docs/certificado-hackathon.jpg](docs/certificado-hackathon.jpg).

## Privacidade por desenho

- **Nenhum dado pessoal é coletado, enviado ou guardado**, a análise acontece na própria máquina/navegador da pessoa.
- Os exemplos são **fictícios e identificados como tal**, criados a partir de padrões públicos de golpes.
- A interface orienta apagar nomes, CPF e outros dados pessoais antes de colar uma mensagem real.
- O projeto nunca pede senha, código ou CPF. Se uma mensagem pede isso, esse já é um dos sinais que ele aponta.

## Limitações e próximos passos

A análise é baseada em regras e palavras-chave: pode não reconhecer golpes muito bem escritos e pode sinalizar mensagens legítimas que usem linguagem urgente. Por isso o projeto **não promete detectar golpes com certeza**, ele cria a pausa, mostra os sinais e orienta a confirmação no canal oficial. Se o Pix suspeito já foi pago, a orientação é contestar no próprio banco e pedir o acionamento do Mecanismo Especial de Devolução (MED), além de registrar boletim de ocorrência [2].

As regras do analisador seguem os sinais descritos pela Febraban para o golpe da falsa central: pedido de senha, código ou token, urgência, transferência para "resolver" problema na conta e instalação de aplicativo [3].

**Ideias futuras:** regras específicas por canal (SMS, e-mail, redes sociais) e versão em aplicativo nativo.

## Autora

**Yasmin Moreno Mendes** — bacharel em direito, pós-graduanda em direito corporativo e compliance, em transição para o desenvolvimento Java voltado ao mercado financeiro. Este projeto nasceu do encontro desses dois lados no qual sou apaixonada por ambas: a regra que protege e o código que pode proteger **antes** do prejuízo acontecer.

[LinkedIn](https://www.linkedin.com/in/yasminmorenomendes)

## Bibliografia

1. FÓRUM BRASILEIRO DE SEGURANÇA PÚBLICA (FBSP). *O avanço do estelionato em um Brasil cada vez mais digital* — texto adaptado da 20ª edição do Anuário Brasileiro de Segurança Pública (dados de 2025: 2.261.055 ocorrências de estelionato; principal crime patrimonial; +429,8% vs. 2018). Fonte Segura/FBSP: https://fontesegura.forumseguranca.org.br/o-avanco-do-estelionato-em-um-brasil-cada-vez-mais-digital/ (acesso em 16/12/2026).
2. BANCO CENTRAL DO BRASIL. *FAQ Participantes do Pix* — Mecanismo Especial de Devolução (MED): devolução em casos de fundada suspeita de fraude ou falha operacional, sem garantia de devolução. https://www.bcb.gov.br/content/estabilidadefinanceira/pix/FAQ_Participantes.pdf (acesso em 16/12/2026).
3. FEBRABAN — Federação Brasileira de Bancos. *Golpe da falsa central telefônica: criminosos usam novas abordagens para enganar clientes*. Alerta de que bancos nunca pedem senhas, códigos, tokens, transferências para resolver problemas na conta nem instalação de aplicativos, e orienta encerrar o contato e procurar os canais oficiais. https://portal.febraban.org.br/noticia/4471/pt-br (acesso em 19/12/2026).
