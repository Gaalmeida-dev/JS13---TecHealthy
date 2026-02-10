import leia from "readline-sync";
import { Colors } from "./src/utils/Colors";
import { Especialista } from "./src/models/Especialista";
import { EspecialistaRepository } from "./src/repositories/EspecialistaRepository";
import { Cliente } from "./src/models/Cliente";
import { ClienteRepository } from "./src/repositories/ClienteRepository";
import { EspecialistaController } from "./src/controller/EspecialistaController";

const clienteRepository = new ClienteRepository();
const especialistaRepository = new EspecialistaRepository();
const especialistaController = new EspecialistaController(especialistaRepository);

let opcao: number;

export function main(): void {
  while (true) {
    console.log(
      Colors.bg.blue,
      Colors.fg.yellow,
      "_____________________________________________________"
    );
    console.log("                                                 ");
    console.log("                  TecHealthy                      ");
    console.log("       Tecnologia e saúde lado a lado           ");
    console.log("                                                 ");
    console.log("_____________________________________________________");
    console.log("                                                 ");
    console.log("           1 - Listar todos os serviços          ");
    console.log("           2 - Listar serviços pelo ID           ");
    console.log("           3 - Cadastrar especialista            ");
    console.log("           4 - Atualizar cadastro                ");
    console.log("           5 - Deletar cadastro                  ");
    console.log("           6 - Marcar Consulta                   ");
    console.log("           0 - Sair                              ");
    console.log("                                                 ");
    console.log("*****************************************************");
    console.log("                                                 ", Colors.reset);

    opcao = leia.questionInt("Selecione a opção desejada: ");

    if (opcao === 0) {
      console.log(
        Colors.fg.greenstrong,
        "\nTecHealth - O seu bem‑estar começa aqui!"
      );
      sobre();
      console.log(Colors.reset, "");
      process.exit(0);
    }

    switch (opcao) {
      case 1:
        console.log(
          Colors.fg.whitestrong,
          "\n\nLISTAR TODOS OS SERVIÇOS: \n\n",
          Colors.reset
        );
        listarTodosEspecialistas();
        keyPress();
        break;

      case 2:
        console.log(
          Colors.fg.whitestrong,
          "\n\nBUSCAR SERVIÇOS POR ID: \n\n",
          Colors.reset
        );
        listarEspecialistaPorId();
        keyPress();
        break;

      case 3:
        console.log(
          Colors.fg.whitestrong,
          "\n\nCADASTRAR ESPECIALISTA: \n\n",
          Colors.reset
        );
        cadastrarEspecialista();
        keyPress();
        break;

      case 4:
        console.log(
          Colors.fg.whitestrong,
          "\n\nATUALIZAR CADASTRO: \n\n",
          Colors.reset
        );
        atualizarEspecialista();
        keyPress();
        break;

      case 5:
        console.log(
          Colors.fg.whitestrong,
          "\n\nDELETAR CADASTRO: \n\n",
          Colors.reset
        );
        deletarEspecialista();
        keyPress();
        break;

      case 6:
        console.log(
          Colors.fg.whitestrong,
          "\n\nMARCAR CONSULTA (CLIENTE): \n\n",
          Colors.reset
        );
        marcarConsulta();
        keyPress();
        break;

      default:
        console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);
        keyPress();
    }
  }
}

function listarTodosEspecialistas(): void {
  const especialistas = especialistaController.listarTodos();

  if (especialistas.length === 0) {
    console.log("Nenhum serviço cadastrado.");
    return;
  }

  console.log("=".repeat(70));
  console.log("Código\tNome\t\t\tEspecialidade\t\t\tPreço da Consulta");
  console.log("=".repeat(70));

  especialistas.forEach((e: Especialista) => {
    console.log(
      `${e.codigo}\t${e.nome}\t\t${e.especialidade}\t\tR$ ${e.preco.toFixed(2)}`
    );
  });
}

function listarEspecialistaPorId(): void {
  const codigo = leia.questionInt("Informe o código do serviço: ");
  const especialista = especialistaController.findById(codigo);

  if (!especialista) {
    console.log("Serviço não encontrado.");
    return;
  }

  console.log(`Código: ${especialista.codigo}`);
  console.log(`Nome:   ${especialista.nome}`);
  console.log(`Preço:  R$ ${especialista.preco.toFixed(2)}`);
}

function mostrarEspecialidades(): void {
  console.log("Especialidades disponíveis:");
  console.log("1 - Psicologia");
  console.log("2 - Dermatologista");
  console.log("3 - Clínico Geral");
  console.log("4 - Fisioterapeuta");
  console.log("5 - Pediatra");
}

function cadastrarEspecialista(): void {
  const nome = leia.question("Nome do Especialista: ").trim();
  if (!nome) {
    console.log("Nome do profissional é obrigatório.");
    return;
  }

  mostrarEspecialidades();
  const escolha = leia.questionInt("Escolha a especialidade (1-5): ");
  let especialidade = "";

  if (escolha === 1) especialidade = "Psicologia";
  else if (escolha === 2) especialidade = "Dermatologista";
  else if (escolha === 3) especialidade = "Clínico Geral";
  else if (escolha === 4) especialidade = "Fisioterapeuta";
  else if (escolha === 5) especialidade = "Pediatra";
  else {
    console.log("Especialidade inválida.");
    return;
  }

  const preco = leia.questionFloat("Preço da consulta: ");
  if (preco <= 0) {
    console.log("Preço da consulta deve ser maior que 0.");
    return;
  }

  const especialista = new Especialista(0, nome, especialidade, preco);
  especialistaController.cadastrar(especialista);

  console.log(
    Colors.fg.greenstrong,
    `Especialista cadastrado com sucesso! Código: ${especialista.codigo} | Especialidade: ${especialista.especialidade}`
  );
}

function atualizarEspecialista(): void {
  const codigo = leia.questionInt("Informe o código do profissional: ");
  const especialista = especialistaController.findById(codigo);

  if (!especialista) {
    console.log("Profissional não encontrado.");
    return;
  }

  console.log(
    `Serviço atual: ${especialista.nome} (R$ ${especialista.preco.toFixed(2)})`
  );

  const nome = leia.question("Novo nome (Enter para manter): ").trim();
  const preco = leia.questionFloat("Novo preço (0 para manter): ");

  mostrarEspecialidades();
  const escolha = leia.questionInt("Nova especialidade (1-5, 0 para manter): ");

  if (escolha === 1) especialista.especialidade = "Psicologia";
  else if (escolha === 2) especialista.especialidade = "Dermatologista";
  else if (escolha === 3) especialista.especialidade = "Clínico Geral";
  else if (escolha === 4) especialista.especialidade = "Fisioterapeuta";
  else if (escolha === 5) especialista.especialidade = "Pediatra";

  if (nome) especialista.nome = nome;
  if (preco > 0) especialista.preco = preco;

  const result = especialistaController.atualizar(especialista);
  if (result) console.log("Cadastro atualizado com sucesso!");
  else console.log("Erro ao atualizar o cadastro.");
}

function deletarEspecialista(): void {
  const codigo = leia.questionInt("Informe o código do cadastro: ");
  const especialista = especialistaController.findById(codigo);

  if (!especialista) {
    console.log("Cadastro não encontrado.");
    return;
  }

  const confirma = leia
    .question(`Deseja deletar o cadastro de ${especialista.nome}? (S/N): `)
    .trim()
    .toUpperCase();

  if (confirma !== "S") {
    console.log("Operação cancelada.");
    return;
  }

  const result = especialistaController.deletar(codigo);
  if (result) console.log("Cadastro deletado com sucesso!");
  else console.log("Erro ao deletar o cadastro.");
}

function marcarConsulta(): void {
  const nome = leia.question("Nome do cliente: ").trim();
  if (!nome) {
    console.log("Nome é obrigatório.");
    return;
  }

  const idade = leia.questionInt("Idade do cliente: ");
  if (idade <= 0) {
    console.log("Idade inválida.");
    return;
  }

  const cliente = new Cliente(0, nome, idade);
  clienteRepository.cadastrar(cliente);

  console.log(`\nCliente ${cliente.nome} registrado com código ${cliente.codigo}.\n`);

  mostrarEspecialidades();
  const escolhaEsp = leia.questionInt("Escolha a especialidade (1-5): ");
  let especialidade = "";

  if (escolhaEsp === 1) especialidade = "Psicologia";
  else if (escolhaEsp === 2) especialidade = "Dermatologista";
  else if (escolhaEsp === 3) especialidade = "Clínico Geral";
  else if (escolhaEsp === 4) especialidade = "Fisioterapeuta";
  else if (escolhaEsp === 5) especialidade = "Pediatra";
  else {
    console.log("Especialidade inválida.");
    return;
  }

  const especialistas = especialistaController
    .listarTodos()
    .filter((e: Especialista) => e.especialidade === especialidade);

  if (especialistas.length === 0) {
    console.log(`Nenhum especialista encontrado para ${especialidade}.`);
    return;
  }

  console.log(`\nMédicos disponíveis em ${especialidade}:\n`);
  console.log("=".repeat(60));
  console.log("ID\tNome\t\t\tPreço");
  console.log("=".repeat(60));

  especialistas.forEach((e: Especialista) => {
    console.log(`${e.codigo}\t${e.nome}\t\tR$ ${e.preco.toFixed(2)}`);
  });

  const medicoId = leia.questionInt("\nEscolha o médico pelo ID: ");
  const medico = especialistas.find((e: Especialista) => e.codigo === medicoId);

  if (!medico) {
    console.log("Médico não encontrado para essa especialidade.");
    return;
  }

  cliente.especialidade = especialidade;
  cliente.medicoId = medico.codigo;

  console.log(
    Colors.fg.greenstrong,
    `\nConsulta marcada com sucesso!\nCliente: ${cliente.nome} (${cliente.idade} anos)\nEspecialidade: ${especialidade}\nMédico: ${medico.nome} (ID: ${medico.codigo})\n`
  );
}

function sobre(): void {
  console.log("\n*****************************************************");
  console.log("Projeto Desenvolvido por: ");
  console.log("Gabriela Almeida");
  console.log("https://github.com/Gaalmeida-dev");
  console.log("\n*****************************************************");
}

function keyPress(): void {
  console.log(Colors.reset, "\nPressione enter para continuar...");
  leia.prompt();
}

main();