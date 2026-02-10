import leia from "readline-sync";
import { Colors } from "./src/utils/Colors";

const r1 = Readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

const professionalRepository = new ProfessionalRepository();
const appointmentService = new AppointmentService();
const pricelist = new PriceList();

let opcao: number;

export function main(){
    while (true) {
        console.log(Colors.bg.blue, Colors.fg.yellow, 
                    "_____________________________________________________");
        console.log("                                                     ");
        console.log("                    TecHealthy                       /n");
        console.log("         Tecnologia e saúde lado a lado              ");
        console.log("                                                     ");
        console.log("_____________________________________________________");
        console.log("                                                     ");
        console.log("           1 - Cadastrar especialista                ");
        console.log("           2 - Listar todos os nossos médico         ");
        console.log("           3 - Buscar por especialista               ");
        console.log("           4 - Atualizar cadastro de especialista    ");
        console.log("           5 - Remover cadastro                      ");
        console.log("           6 - Marcar consulta                       ");
        console.log("           7 - Cancelar consulta                     ");
        console.log("           7 - Tabela de preços                      ");
        console.log("           0 - Sair                                  ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", Colors.reset);

        opcao = leia.questionInt("Selecione a opção desejada:");

        if (opcao === 0) {
            console.log(Colors.fg.greenstrong, "\nTecHealth - O seu bem-estar começa aqui!");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.whitestrong, "\n\nCadastrar especialista: \n\n", Colors.reset);
                cadastrarEspecialista();
                keyPress();
                break;

            case 2:
                console.log(Colors.fg.whitestrong, "\n\nListar todos os nossos médicos: \n\n", Colors.reset);
                listarEspecialistas();
                keyPress();
                break;

            case 3:
                console.log(Colors.fg.whitestrong, "\n\nBuscar por especialista: \n\n", Colors.reset);
                buscarPorEspecialidade();
                keyPress();
                break;

            case 4:
                console.log(Colors.fg.whitestrong, "\n\nAtualizar cadastro de especialista: \n\n", Colors.reset);
                atualizarEspecialista();
                keyPress();
                break;
            case 5:
                console.log(Colors.fg.whitestrong, "\n\nRemover cadastro: \n\n", Colors.reset);
                removerEspecialista();
                keyPress();
                break;
            case 6:
                console.log(Colors.fg.whitestrong, "\n\nMarcar consulta: \n\n", Colors.reset);
                marcarConsulta();
                keyPress();
                break;
            case 7:
                console.log(Colors.fg.whitestrong, "\n\nCancelar consulta: \n\n", Colors.reset);
                cancelarConsulta();
                keyPress();
                break;

            case 8: 
                console.log(Colors.fg.whitestrong, "\n\nTabela de preços: \n\n", Colors.reset);
                mostrarTabelaPrecos();
                keyPress();
                break;
            
                default:
                console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);
                keyPress();
        }
    }
}


function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Gabriela Almeida");
    console.log("https://github.com/Gaalmeida-dev");
    console.log("/n*****************************************************");
}

function keyPress(): void {
    console.log(Colors.reset,"\nPressione enter para continuar...");
    leia.prompt();
}

main();