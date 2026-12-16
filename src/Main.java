import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {

        RegraFraude urgencia = new RegraFraude("Urgência", "Agora, urgente, minutos", 2, "Golpista cria pressa para você não pensar direito");
        RegraFraude codigo = new RegraFraude("Pedido de código", "código, senha,  token", 3, "Banco de verdade nunca pede a sua senha ou seu token");

        System.out.println(urgencia.getNome() + " - " + urgencia.getPeso());
        System.out.println(codigo.getNome() + " - " + codigo.getPeso());

        AnalisadorMensagem analisador = new AnalisadorMensagem();
        analisador.adicionarRegra(urgencia);
        analisador.adicionarRegra(codigo);
        String mensagem = "Sua conta será bloqueada. Informe o código agora!";
        LinkedList<RegraFraude> sinais = analisador.analisar(mensagem);

        for (RegraFraude sinal : sinais) {
            System.out.println("Sinal: " + sinal.getNome());
        }
    }
}