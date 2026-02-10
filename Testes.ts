import { Especialista } from "./src/models/Especialista";
import { EspecialistaRepository } from "./src/repositories/EspecialistaRepository";
import { EspecialistaController } from "./src/controller/EspecialistaController";

function titulo(txt: string) {
  console.log("\n" + "=".repeat(70));
  console.log(txt);
  console.log("=".repeat(70));
}

function ok(cond: boolean, msgOK: string, msgFail: string) {
  if (cond) console.log("[OK] " + msgOK);
  else console.log("[FALHOU] " + msgFail);
}

function printLista(controller: EspecialistaController) {
  const lista = controller.listarTodos();
  if (!lista || lista.length === 0) {
    console.log("(vazio)");
    return;
  }
  lista.forEach((e) => {
    console.log(
      `ID: ${e.codigo} | Nome: ${e.nome} | Esp: ${e.especialidade} | Preço: R$ ${e.preco.toFixed(
        2
      )}`
    );
  });
}

function run(): void {
  const repo = new EspecialistaRepository();
  const controller = new EspecialistaController(repo);

  titulo("1) Estado inicial (listarTodos)");
  let lista = controller.listarTodos();
  console.log("Tamanho:", lista.length);
  ok(lista.length === 0, "Lista começa vazia", "Lista não começou vazia");
  printLista(controller);

  titulo("2) CREATE (cadastrar 3 especialistas)");
  const e1 = new Especialista(0, "Ana", "Psicologia", 120);
  const e2 = new Especialista(0, "Bruno", "Dermatologista", 250);
  const e3 = new Especialista(0, "Carla", "Clínico Geral", 180);

  controller.cadastrar(e1);
  controller.cadastrar(e2);
  controller.cadastrar(e3);

  console.log("Códigos gerados:", { e1: e1.codigo, e2: e2.codigo, e3: e3.codigo });
  ok(e1.codigo > 0, "e1 recebeu código", "e1 NÃO recebeu código");
  ok(e2.codigo > 0, "e2 recebeu código", "e2 NÃO recebeu código");
  ok(e3.codigo > 0, "e3 recebeu código", "e3 NÃO recebeu código");
  ok(
    e1.codigo !== e2.codigo && e2.codigo !== e3.codigo,
    "Códigos são diferentes",
    "Códigos repetidos"
  );

  titulo("3) READ (listarTodos após cadastrar)");
  lista = controller.listarTodos();
  console.log("Tamanho:", lista.length);
  ok(lista.length === 3, "Lista tem 3 itens", `Lista tem ${lista.length} itens`);
  printLista(controller);

  titulo("4) READ (findById existente)");
  const achado = controller.findById(e2.codigo);
  console.log("Buscando ID:", e2.codigo);
  console.log("Resultado:", achado);
  ok(!!achado, "Encontrou especialista", "Não encontrou especialista");
  if (achado) {
    ok(achado.nome === "Bruno", "Nome confere", `Nome veio: ${achado.nome}`);
    ok(
      achado.especialidade === "Dermatologista",
      "Especialidade confere",
      `Especialidade veio: ${achado.especialidade}`
    );
    ok(achado.preco === 250, "Preço confere", `Preço veio: ${achado.preco}`);
  }

  titulo("5) READ (findById inexistente)");
  const inexistenteId = 999999;
  const inexistente = controller.findById(inexistenteId);
  console.log("Buscando ID:", inexistenteId);
  console.log("Resultado:", inexistente);
  ok(!inexistente, "Não encontrou (como esperado)", "Encontrou algo inesperado");

  titulo("6) UPDATE (atualizar e1)");
  const paraAtualizar = controller.findById(e1.codigo);
  console.log("Antes:", paraAtualizar);

  if (!paraAtualizar) {
    console.log("[FALHOU] Não achei e1 pra atualizar");
  } else {
    paraAtualizar.nome = "Ana Maria";
    paraAtualizar.preco = 150;

    const resultUpdate = controller.atualizar(paraAtualizar);
    console.log("Atualizar retornou:", resultUpdate);
    ok(resultUpdate === true, "Atualização retornou true", "Atualização retornou false");

    const depois = controller.findById(e1.codigo);
    console.log("Depois:", depois);
    ok(!!depois, "Encontrou e1 depois", "Não encontrou e1 depois");
    if (depois) {
      ok(depois.nome === "Ana Maria", "Nome atualizado", `Nome veio: ${depois.nome}`);
      ok(depois.preco === 150, "Preço atualizado", `Preço veio: ${depois.preco}`);
    }
  }

  titulo("7) UPDATE (id inexistente deve falhar)");
  const fake = new Especialista(999999, "Fake", "Pediatra", 999);
  const failUpdate = controller.atualizar(fake);
  console.log("Atualizar fake retornou:", failUpdate);
  ok(failUpdate === false, "Falhou como esperado", "Não falhou (inesperado)");

  titulo("8) DELETE (deletar e2)");
  const resultDelete = controller.deletar(e2.codigo);
  console.log("Deletar retornou:", resultDelete);
  ok(resultDelete === true, "Deletou com sucesso", "Não deletou");

  titulo("9) READ (listarTodos após deletar e2)");
  lista = controller.listarTodos();
  console.log("Tamanho:", lista.length);
  ok(lista.length === 2, "Lista tem 2 itens", `Lista tem ${lista.length} itens`);
  printLista(controller);

  titulo("10) DELETE (deletar e2 de novo deve falhar)");
  const failDelete = controller.deletar(e2.codigo);
  console.log("Deletar novamente retornou:", failDelete);
  ok(failDelete === false, "Falhou como esperado", "Não falhou (inesperado)");

  titulo("✅ FIM DOS TESTES");
}

run();