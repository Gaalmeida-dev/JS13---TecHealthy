export class Especialista {
  constructor(
    public codigo: number,
    public nome: string,
    public especialidade: string,
    public preco: number
  ) {
    if (!nome || nome.trim() === "") {
      throw new Error("Nome do especialista é obrigatório.");
    }
    if (preco <= 0) {
      throw new Error("Preço da consulta deve ser maior que 0.");
    }
  }

  toString(): string {
    return `Código: ${this.codigo} | Nome: ${this.nome} | Especialidade: ${this.especialidade} | Preço: R$ ${this.preco.toFixed(2)}`;
  }
}



