import { Cliente } from "../models/Cliente";
import { ClienteRepository } from "../repositories/ClienteRepository";

export class ClienteController {
  private repo: any; 

  constructor() {
    this.repo = new ClienteRepository();
  }

  listarTodos(): void {
    const clientes = this.repo.listarTodos();
    if (clientes.length === 0) {
      console.log("Nenhum cliente cadastrado.");
      return;
    }

    console.log("=".repeat(60));
    console.log("ID\tNome\t\tIdade\tEspecialidade\t\tMédico ID");
    console.log("=".repeat(60));

    clientes.forEach((c: Cliente) => {  
      const especialidade = c.especialidade || "Não informada";
      const medicoId = c.medicoId || "Não informado";

      console.log(`${c.codigo}\t${c.nome}\t\t${c.idade}\t${especialidade}\t${medicoId}`);
    });
  }

  findById(codigo: number): Cliente | undefined {
    return this.repo.findById(codigo);
  }

  cadastrar(cliente: Cliente): void {
    this.repo.cadastrar(cliente);
  }

  atualizar(cliente: Cliente): boolean {
    return this.repo.atualizar(cliente);
  }

  deletar(codigo: number): boolean {
    return this.repo.deletar(codigo);
  }
}