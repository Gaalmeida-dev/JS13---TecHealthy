export class Produto {
    constructor(
        public codigo: number,
        public nome: string,
        public preco: number
    ) {}

    toString(): string{
        return `Código:${this.codigo} Nome: ${this.nome} Preço R$${this.preco.toFixed(2)}`;
    }
}