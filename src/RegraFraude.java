public class RegraFraude {
    private String nome;
    private String palavrasChave;
    private int peso;
    private String explicacao;

    public RegraFraude(String nome, String palavrasChave, int peso, String explicacao) {
        if (nome == null || nome.trim().isEmpty()) {
            throw new IllegalArgumentException("O nome da regra não pode ser vazio.");
        }
        if (palavrasChave == null || palavrasChave.trim().isEmpty()) {
            throw new IllegalArgumentException("A regra precisa ter pelo menos uma palavra-chave.");
        }
        if (peso <= 0) {
            throw new IllegalArgumentException("O peso da regra deve ser maior que zero.");
        }
        if (explicacao == null || explicacao.trim().isEmpty()) {
            throw new IllegalArgumentException("A explicação da regra não pode ser vazia.");
        }

        this.nome = nome;
        this.palavrasChave = palavrasChave;
        this.peso = peso;
        this.explicacao = explicacao;
    }

    public String getNome() {
        return nome;
    }

    public String getPalavrasChave() {
        return palavrasChave;
    }

    public int getPeso() {
        return peso;
    }

    public String getExplicacao() {
        return explicacao;
    }
}