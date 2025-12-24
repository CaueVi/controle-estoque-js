import Produto from "./produto.js";
import Estoque from "./estoque.js";

const estoque = new Estoque();
try{
    estoque.adicionarProduto(new Produto("RTX 4090", 2359, 3));
    estoque.adicionarProduto(new Produto("SSD 1T", 599, 6))

    estoque.venderProduto("Mouse", 6)
    estoque.reporProduto("RTX 4090", 10)

    estoque.atualizarProduto("Mouse", { preco: 180 })
    estoque.atualizarProduto("Notebook", { estoque: 10 })

    estoque.removerProduto("Headset")
    
    console.log(estoque.listarProdutos())
} catch(erro){
    console.log("Erro: ", erro.message)
}

