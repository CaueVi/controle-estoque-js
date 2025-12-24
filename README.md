📦 Sistema de Controle de Estoque (CRUD)

Projeto desenvolvido em JavaScript com foco em Programação Orientada a Objetos (POO), simulando um sistema de controle de estoque com operações completas de CRUD (Create, Read, Update, Delete).

Este projeto foi criado com o objetivo de praticar lógica, POO, organização de código e boas práticas, além de servir como item de portfólio.

🚀 Funcionalidades

✅ Cadastro de produtos

✅ Listagem de produtos

✅ Busca de produto por nome

✅ Venda de produtos (com validação de estoque)

✅ Reposição de estoque

✅ Atualização de dados do produto

✅ Remoção de produtos

✅ Tratamento de erros com throw e try/catch

🧱 Estrutura do Projeto
controle-estoque/
│
├── index.js        # Fluxo principal e interação
├── produto.js      # Classe Produto (regras de negócio)
├── estoque.js      # Classe Estoque (gerenciamento dos produtos)
└── README.md

🧠 Conceitos Aplicados

Programação Orientada a Objetos (POO)

Classes e métodos

Encapsulamento de regras de negócio

Separação de responsabilidades

Manipulação de arrays (map, find, findIndex, join)

Tratamento de exceções (throw, try/catch)

CRUD completo em memória

📦 Exemplo de Uso
const estoque = new Estoque();

estoque.adicionarProduto(new Produto("RTX 4090", 2359, 3));
estoque.venderProduto("Mouse", 2);
estoque.reporProduto("RTX 4090", 5);

console.log(estoque.listarProdutos());

⚠️ Regras de Negócio

Não é permitido cadastrar produtos com nomes duplicados

Não é permitido vender mais itens do que há em estoque

Quantidades e preços devem ser valores positivos

Todas as validações são feitas nas classes de domínio

🛠️ Tecnologias Utilizadas

JavaScript (ES6+)

Node.js (para execução no terminal)

Git e GitHub

📈 Possíveis Evoluções

Interface em HTML/CSS/JavaScript

Persistência de dados (localStorage ou banco de dados)

API REST com Node.js

Testes automatizados

Menu interativo no terminal

👤 Autor

Cauê Silva
Estudante de Análise e Desenvolvimento de Sistemas
Focado em desenvolvimento Full Stack e boas práticas de software
