// Validações e funções extras
document.getElementById('formAgendamento').addEventListener('submit', function(e) {
    // Validação simples antes de enviar
    let nome = document.getElementById('nome').value;
    let telefone = document.getElementById('telefone').value;
    
    if (nome.length < 3) {
        alert('Por favor, digite seu nome completo!');
        e.preventDefault(); // Impede o envio
        return;
    }

    if (telefone.length < 14) {
        alert('Digite um telefone válido com DDD!');
        e.preventDefault();
        return;
    }

    // Se estiver tudo certo, deixa enviar e mostra mensagem
    document.getElementById('mensagemSucesso').style.display = 'block';
});