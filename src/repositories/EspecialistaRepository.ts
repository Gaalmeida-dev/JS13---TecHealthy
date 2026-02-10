import { Especialista } from "../models/Especialista";

export class EspecialistaRepository {
  private especialistas: Especialista[] = [];
  private proximoCodigo = 1;

  private getProximoCodigo(): number {
    return this.proximoCodigo++;
  }

  listarTodos(): Especialista[] {
    return [...this.especialistas];
  }

  findById(codigo: number): Especialista | undefined {
    return this.especialistas.find(e => e.codigo === codigo);
  }

  cadastrar(especialista: Especialista): void {
    especialista.codigo = this.getProximoCodigo();
    this.especialistas.push(especialista);
  }

  atualizar(especialista: Especialista): boolean {
    const index = this.especialistas.findIndex(e => e.codigo === especialista.codigo);
    if (index === -1) return false;
    this.especialistas[index] = especialista;
    return true;
  }

  deletar(codigo: number): boolean {
    const index = this.especialistas.findIndex(e => e.codigo === codigo);
    if (index === -1) return false;
    this.especialistas.splice(index, 1);
    return true;
  }
}