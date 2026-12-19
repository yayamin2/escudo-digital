import java.util.LinkedList;

public class DiagnosticoRisco {
    private LinkedList<RegraFraude> sinais;
    private int pontuacaoTotal;
    private String nivelRisco;

    public DiagnosticoRisco(LinkedList<RegraFraude> sinais) {
        if (sinais == null) {
            throw new IllegalArgumentException("A lista de sinais não pode ser nula.");
        }

        this.sinais = sinais;
        this.pontuacaoTotal = calcularPontuacao();
        this.nivelRisco = definirNivelRisco();
    }

    private int calcularPontuacao() {
        int soma = 0;
        for (RegraFraude sinal : sinais) {
            if (sinal == null) {
                throw new IllegalArgumentException("A lista contém um sinal nulo.");
            }
            soma += sinal.getPeso();
        }
        return soma;
    }

    private String definirNivelRisco() {
        if (pontuacaoTotal >= 5) {
            return "ALTO";
        } else if (pontuacaoTotal >= 2) {
            return "MÉDIO";
        } else {
            return "BAIXO";
        }
    }

    public String getChecklistPausa() {
        return "Checklist - Pausa de 60 segundos antes do Pix:\n"
                + "1. Verifique se o remetente é conhecido.\n"
                + "2. Confirme a solicitação pelo aplicativo do banco.\n"
                + "3. Desconfie de urgência ou pressão para agir rápido.\n"
                + "4. Não compartilhe códigos, senhas ou tokens e nem clique em links suspeitos.\n"
                + "5. Em caso de dúvida, ligue para um familiar de confiança.";
    }

    public String gerarAlertaFamilia() {
        return "Alerta Escudo Digital: Recebi uma mensagem suspeita (risco "
                + nivelRisco + ", " + sinais.size()
                + " sinais encontrados). Não cliquei em nada e vou confirmar no canal oficial do banco antes de qualquer Pix.";
    }

    public int getPontuacaoTotal() {
        return pontuacaoTotal;
    }

    public String getNivelRisco() {
        return nivelRisco;
    }
}