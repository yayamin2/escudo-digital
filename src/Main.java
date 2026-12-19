import java.util.LinkedList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        try {
            AnalisadorMensagem analisador = new AnalisadorMensagem();

            analisador.adicionarRegra(new RegraFraude("Urgência", "agora, urgente, minutos, imediato, hoje", 2, "Golpista cria pressa para você não pensar direito."));
            analisador.adicionarRegra(new RegraFraude("Pedido de código", "codigo, senha, token, sms", 3, "Banco de verdade nunca pede a sua senha ou seu token."));
            analisador.adicionarRegra(new RegraFraude("Link estranho", "http, https, bit.ly, clique aqui", 2, "Evite clicar em links recebidos por mensagem."));
            analisador.adicionarRegra(new RegraFraude("Pix para terceiro", "pix, chave aleatoria, transferencia, estorno", 3, "Pedidos de Pix para cancelar compras ou liberar valores são táticas de golpe."));
            analisador.adicionarRegra(new RegraFraude("Ameaça ou bloqueio", "bloqueada, cancelada, conta suspensa, multa, processo, negativado", 3, "Ameaças servem para assustar você e fazer agir sem checar a fonte oficial."));
            analisador.adicionarRegra(new RegraFraude("Pedido de segredo", "nao conte, sigilo, segredo, nao desligue, nao avise", 3, "Golpistas pedem sigilo para impedir que familiares ou o banco real alertem você."));
            analisador.adicionarRegra(new RegraFraude("Acesso remoto", "anydesk, teamviewer, acesso remoto, instale o app, aplicativo de suporte", 4, "Nunca instale aplicativos que permitem outra pessoa mexer no seu celular ou computador."));
            analisador.adicionarRegra(new RegraFraude("Prêmio fácil", "ganhou, premio, sorteio, resgate, dinheiro facil, pix premiado", 2, "Promessas de ganho rápido ou prêmio sem você ter participado costumam ser isca de golpe."));
            analisador.adicionarRegra(new RegraFraude("Troca de número", "numero novo, troquei de numero, mudei de numero, salva esse numero", 2, "Sempre confirme por ligação de voz no número antigo antes de mandar dinheiro para 'familiar' com número novo."));
            analisador.adicionarRegra(new RegraFraude("Falsa central", "central de seguranca, setor de fraude, compra nao reconhecida, protocolo, gerente", 3, "Desligue e ligue você mesmo para o número oficial que está no verso do seu cartão ou no app do banco."));

            System.out.println("=== ESCUDO DIGITAL ===");
            System.out.println("Cole ou digite a mensagem suspeita e aperte Enter:");
            String mensagem = scanner.nextLine();

            if (mensagem.trim().isEmpty()) {
                System.out.println("\nNenhuma mensagem foi digitada. Tente novamente colando um texto para análise.");
                return;
            }

            LinkedList<RegraFraude> sinais = analisador.analisar(mensagem);
            DiagnosticoRisco diagnostico = new DiagnosticoRisco(sinais);

            System.out.println("\n--- RESULTADO ---");
            System.out.println("Nível de risco: " + diagnostico.getNivelRisco() + " (Pontuação: " + diagnostico.getPontuacaoTotal() + ")");

            if (sinais.isEmpty()) {
                System.out.println("Nenhum sinal de golpe identificado pelas regras atuais.");
            } else {
                System.out.println("Sinais encontrados:");
                for (RegraFraude sinal : sinais) {
                    System.out.println("- [" + sinal.getNome() + "] " + sinal.getExplicacao());
                }
            }

            System.out.println("\n" + diagnostico.getChecklistPausa());
            System.out.println("\n" + diagnostico.gerarAlertaFamilia());

        } catch (IllegalArgumentException | IllegalStateException e) {
            System.out.println("\nErro de validação: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("\nOcorreu um erro inesperado ao analisar a mensagem.");
        } finally {
            scanner.close();
        }
    }
}