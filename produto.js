

export default class Produto{
    constructor(produtoNome, produtoPreco, produtoEstoque){
        this.nome = produtoNome,
        this.preco = produtoPreco,
        this.estoque = produtoEstoque
    }

    vender(quantidade){
        if (quantidade > this.estoque){
            throw new Error("Não é possível vender mais do que a quantidade em estoque")
        } else if(quantidade <= 0){
            throw new Error("Quantidade inválida")
        } 
            this.estoque -= quantidade
            return this.preco*quantidade
        }

    repor(quantidade){
        if(quantidade <= 0){
            throw new Error("Quantidade inválida")
        }
            this.estoque += quantidade
        }
        
getResumo(){
 return `
--- Resumo ---
Produto: ${this.nome}
Preço: ${this.preco}
Estoque: ${this.estoque}`;
}
}

