$(document).ready(function() {
    $('#telefone').mask('(00) 00000-0000');
    
    $('#meuForm').validate({
        rules: {
            nome: {
                required: true
            },
            email: {
                required: true,
                email: true
            },
            mensagem: {
                required: true
            }
        },
        messages: {
            nome: 'Por favor, insira o seu nome',
            email: 'Por favor, insira um e-mail válido',
            mensagem: 'Por favor, insira uma mensagem'
        },
        submitHandler: function(form) {
            alert('Formulário enviado com sucesso!');
        },
        invalidHandler: function(event, validator) {
            alert('Por favor, preencha o formulário corretamente para prosseguir.');
        }
    });
});