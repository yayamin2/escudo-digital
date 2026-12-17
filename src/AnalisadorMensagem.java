import java.util.LinkedList;

public class AnalisadorMensagem {
    private LinkedList<RegraFraude> regras;

    public AnalisadorMensagem() {
        this.regras = new LinkedList<>();
    }

    public void adicionarRegra(RegraFraude regra) {
        this.regras.add(regra);
    }

    public LinkedList<RegraFraude> analisar(String mensagem) {
        if (mensagem == null || mensagem.trim().isEmpty()) {
            return new LinkedList<>();
        }
        String texto = tirarAcentos(mensagem.toLowerCase());
        LinkedList<RegraFraude> encontrados = new LinkedList<>();

        for (RegraFraude regra : regras) {
            String[] palavras = regra.getPalavrasChave().split(",");
            for (String palavra : palavras) {
                if (texto.contains(tirarAcentos(palavra.trim().toLowerCase()))) {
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