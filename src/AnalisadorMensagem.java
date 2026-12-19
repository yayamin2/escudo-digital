import java.util.LinkedList;

public class AnalisadorMensagem {
    private LinkedList<RegraFraude> regras;

    public AnalisadorMensagem() {
        this.regras = new LinkedList<>();
    }

    public void adicionarRegra(RegraFraude regra) {
        if (regra == null) {
            throw new IllegalArgumentException("A regra não pode ser nula.");
        }
        this.regras.add(regra);
    }

    public LinkedList<RegraFraude> analisar(String mensagem) {
        if (regras.isEmpty()) {
            throw new IllegalStateException("Nenhuma regra de fraude foi cadastrada no analisador.");
        }
        if (mensagem == null || mensagem.trim().isEmpty()) {
            return new LinkedList<>();
        }

        String texto = tirarAcentos(mensagem.toLowerCase());
        LinkedList<RegraFraude> encontrados = new LinkedList<>();

        for (RegraFraude regra : regras) {
            String[] palavras = regra.getPalavrasChave().split(",");
            for (String palavra : palavras) {
                String termo = tirarAcentos(palavra.trim().toLowerCase());
                if (!termo.isEmpty() && texto.contains(termo)) {
                    encontrados.add(regra);
                    break;
                }
            }
        }
        return encontrados;
    }

    private String tirarAcentos(String texto) {
        return java.text.Normalizer.normalize(texto, java.text.Normalizer.Form.NFD).replaceAll("\\p{M}", "");
    }
}