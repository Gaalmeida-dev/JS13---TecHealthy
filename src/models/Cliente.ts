export class Cliente {
  constructor(
    public codigo: number,
    public nome: string,
    public idade: number,
    public especialidade?: string,
    public medicoId?: number
  ) {}
}