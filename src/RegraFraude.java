public class RegraFraude {
    private String nome;
    private String palavrasChave;
    private int peso;
    private String explicacao;

    public RegraFraude(String nome, String palavrasChave, int peso, String explicacao) {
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
