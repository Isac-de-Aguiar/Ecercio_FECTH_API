📑 Cadastro de Usuário com Autopreenchimento de CEP
Este projeto é um exercício prático focado no consumo de APIs externas e manipulação de armazenamento local no navegador. A aplicação permite cadastrar um endereço completo a partir do CEP e garante a persistência dos dados informados pelo usuário.

🚀 Objetivo
Desenvolver uma interface funcional que utilize a Fetch API para buscar dados do serviço ViaCEP e a Web Storage API (LocalStorage) para manter a experiência do usuário consistente, mesmo após o recarregamento da página.

🛠️ Tecnologias Utilizadas
HTML5: Estrutura semântica do formulário.

CSS3: Estilização básica para melhor usabilidade.

JavaScript (ES6+): * Fetch API para requisições assíncronas.

LocalStorage para persistência de dados.

Async/Await para manipulação de promessas.

⚙️ Funcionalidades
Consulta de CEP: Ao digitar um CEP válido (8 dígitos) e sair do campo (blur), a aplicação busca automaticamente o logradouro, bairro, cidade e estado.

Persistência de Dados: Todos os campos preenchidos são salvos em tempo real no localStorage.

Restauração de Sessão: Ao fechar o navegador ou recarregar a página (F5), os dados previamente digitados são recuperados e inseridos novamente nos campos.

Limpeza de Cache: Um botão dedicado permite limpar o formulário e remover os dados salvos no armazenamento do navegador.

📁 Estrutura do Projeto
Plaintext
├── index.html      # Interface da aplicação
├── styles.css      # Estilização (opcional)
└── script.js       # Lógica de consumo de API e Web Storage
📋 Como executar o projeto
Clone este repositório:

Bash
git clone https://github.com/seu-usuario/nome-do-repositorio.git
Navegue até a pasta do projeto:

Bash
cd nome-do-repositorio
Abra o arquivo index.html em seu navegador de preferência.

🧑‍💻 Exemplo de Uso
Digite o seu CEP no campo correspondente.

Observe que os campos de endereço serão preenchidos automaticamente.

Preencha o número da residência.

Atualize a página (F5) e veja que os dados continuam lá!

📄 Licença
Este projeto foi desenvolvido para fins educativos. Sinta-se livre para usar e modificar.

Desenvolvido como parte do exercício prático de Integração de APIs e Web Storage.