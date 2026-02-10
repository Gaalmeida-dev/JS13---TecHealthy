import { Especialista } from "../models/Especialista";
import { EspecialistaRepository } from "../repositories/EspecialistaRepository";

export class EspecialistaController {
  constructor(private repo: EspecialistaRepository) {}

  listarTodos(): Especialista[] {
    return this.repo.listarTodos();
  }

  findById(codigo: number): Especialista | undefined {
    return this.repo.findById(codigo);
  }

  cadastrar(especialista: Especialista): void {
    this.repo.cadastrar(especialista);
  }

  atualizar(especialista: Especialista): boolean {
    return this.repo.atualizar(especialista);
  }

  deletar(codigo: number): boolean {
    return this.repo.deletar(codigo);
  }
}
