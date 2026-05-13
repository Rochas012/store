import { useState } from "react"

export default function ListaProdutos() {

    const [produtos, setProdutos] = useState([
        {
            nome: "Subnautica 2",
            preco: 119,
            descricao: "Pré-venda"
        }
    ]);

    return (
        <h1>Lista Produtos</h1>
        
    )
}