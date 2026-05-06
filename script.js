// Seleção ods elementos
const cepInput = document.querySelector('#cep');
const logradouroInput = document.querySelector('#logradouro');
const bairroInput = document.querySelector('#bairro');
const cidadeInput = document.querySelector('#cidade');
const estadoInput = document.querySelector('#estado');
const formulario = document.querySelector('#dados-formulario');

// Função que preenche os campos automaticamente
const preencherCampos = (dados) => {
    if(dados.erro) {
        alert("CEP não encontrado");
        return;
    }
    logradouroInput.value = dados.logradouro;
    bairroInput.value = dados.bairro;
    cidadeInput.value = dados.localidade;
    estadoInput.value = dados.uf;
};

// Evento que busca o CEP 
cepInput.addEventListener('blur', async() => {
    let cep = cepInput.value.replace(/\D/g, ''); // remove caracteres não numéricos

    if(cep.length === 8) {
        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await  response.json();
            preencherCampos(dados);
        } catch (error) {
            console.error("Erro ao buscar o CEP: ", error);
            alert("Erro ao conectar com o serviço de CEP.");
        }
    }
});

// Botão que limpa os dados informados
document.querySelector('#limpar-dados').addEventListener('click', () => {
    formulario.reset();
});