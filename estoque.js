import Produto from "./produto.js";

export default class Estoque {
    constructor() {
        this.produtos = new Array(
            new Produto("Notebook", 3000, 5),
            new Produto("Mouse", 150, 20),
            new Produto("Teclado", 250, 15),
            new Produto("Monitor", 1200, 8),
            new Produto("Headset", 400, 12)
        );
    }

    adicionarProduto(produto){
        if(!(produto instanceof Produto)){
            throw new Error("Só é possível adicionar objetos do tipo produto")
        }

        const existe = this.produtos.find(p => p.nome === produto.nome);

        if(existe){
            throw new Error("Produto já cadastrado")
        }

        this.produtos.push(produto);
    }

    listarProdutos(){
        return this.produtos
        .map(produto => produto.getResumo())
        .join("\n-----------------------\n")
    }

    buscarProduto(nome){
        const produto = this.produtos.find(p => p.nome === nome);

        if(!produto){
            throw new Error("Produto não encontrado")
        };

        return produto;
    }

    venderProduto(nome, quantidade){
        const produto = this.buscarProduto(nome)
        return produto.vender(quantidade);
    }

    reporProduto(nome, quantidade){
        const produto = this.buscarProduto(nome)
        produto.repor(quantidade)
    }

    atualizarProduto(nome, novosDados){

        const produto = this.buscarProduto(nome)

        if(novosDados.nome !== undefined){
            produto.nome = novosDados.nome;
        }

        if(novosDados.preco !== undefined){
            if(novosDados.preco <= 0){
                throw new Error("Preço inválido")
            }
            produto.preco = novosDados.preco
        }

        if(novosDados.estoque !== undefined){
            if(novosDados.estoque < 0){
                throw new Error("Quantidade inválida")
            }
            produto.estoque = novosDados.estoque
        }
    }

    removerProduto(nome){
        const index = this.produtos.findIndex(p => p.nome === nome);
        if(index === -1){
            throw new Error("Produto não encontrado")
        }
        this.produtos.splice(index, 1)
    }
}