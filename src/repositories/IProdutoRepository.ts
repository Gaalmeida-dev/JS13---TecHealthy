import { Produto } from "../models/Produto"

export interface IProdutoRepository {
    listarTodos(): Produto[];
    findById(codigo: number): Produto | undefined;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): boolean
    deletar(codigo: number): boolean;

}