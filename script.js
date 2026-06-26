function revelarMensagem() {
document.getElementById("mensagem").InnerText = "Olá, você alterou a mensagem chamendo uma função JS"
}

function mostrarNome() {
    let nome = document.getElementById("nomeUsuário").value;

    document.getElementById("resultadoNome").InnerText = "Bem-vindo, " + nome + "!";
}