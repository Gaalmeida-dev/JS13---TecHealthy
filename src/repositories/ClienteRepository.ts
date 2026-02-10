import { Cliente } from "../models/Cliente";

let clientes: Cliente[] = [];
let proximoCodigoCliente = 1;

export class ClienteRepository {
  cadastrar(cliente: Cliente): void {
    cliente.codigo = proximoCodigoCliente++;
    clientes.push(cliente);
  }

  listarTodos(): Cliente[] {
    return [...clientes];
  }

  findById(codigo: number): Cliente | undefined {
    return clientes.find(c => c.codigo === codigo);
  }

  atualizar(cliente: Cliente): boolean {
    const index = clientes.findIndex(c => c.codigo === cliente.codigo);
    if (index === -1) return false;
    clientes[index] = cliente;
    return true;
  }

  deletar(codigo: number): boolean {
    const index = clientes.findIndex(c => c.codigo === codigo);
    if (index === -1) return false;
    clientes.splice(index, 1);
    return true;
  }
}