import { Cliente } from "../models/Cliente";

let clientes: Cliente[] = [];
let proximoCodigoCliente = 1;

export class ClienteRepository {
  cadastrar(cliente: Cliente): void {
    cliente.codigo = proximoCodigoCliente++;
    clientes.push(cliente);
  }

  listarTodos(): Cliente[] {
    return clientes;
  }

  findById(codigo: number): Cliente | undefined {
    return clientes.find(c => c.codigo === codigo);
  }
}
