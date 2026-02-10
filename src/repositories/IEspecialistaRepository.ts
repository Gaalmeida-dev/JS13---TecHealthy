import { Especialista } from "../models/Especialista";

export interface IEspecialistaRepository {
  listarTodos(): Especialista[];
  findById(codigo: number): Especialista | undefined | null;
  cadastrar(especialista: Especialista): void;
  atualizar(especialista: Especialista): boolean;
  deletar(codigo: number): boolean;
}