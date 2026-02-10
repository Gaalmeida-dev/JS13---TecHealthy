import { IProdutoRepository } from "./IProdutoRepository"; 
import { Produto } from "../models/Produto";

export class ProdutoRepository implements IProdutoRepository {
    static findById(codigo: number) {
        throw new Error("Method not implemented.");
    }
    static deletar(codigo: number) {
        throw new Error("Method not implemented.");
    }
    private produtos: Produto[] = [];
        
    private proximoCodigo = 1;
    private getProximoCodigo(): number {
        return this.proximoCodigo++;
    }
 listarTodos(): Produto[] {
     return [...this.produtos];
 }

 findById(codigo: number): Produto | undefined {
     return this.produtos.find(p => p.codigo === codigo);
 }

 cadastrar(produto: Produto): void{
    produto.codigo = this.getProximoCodigo();
    this.produtos.push(produto);
 }

 atualizar(produto: Produto): boolean {
     const index = this.produtos.findIndex(p => p.codigo === produto.codigo);
     if (index === -1) return false;
     this.produtos[index] = produto;
     return true;
 }
deletar(codigo: number): boolean {
    const index = this.produtos.findIndex(p => p.codigo === codigo);
    if (index === -1) return false;
    this.produtos.splice(index, 1);
    return true;
}  
}