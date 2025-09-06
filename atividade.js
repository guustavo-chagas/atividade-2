var numerodeaulas = Number(prompt("Digite o número de aulas do semestre:"));
var numerodefaltas = Number(prompt("Digite quantas faltas você teve:"));
var frequencia = ((numerodeaulas - numerodefaltas) / numerodeaulas) * 100;
var avaliacao1 = Number(prompt("Digite sua primeira nota (P1):"));
var avaliacao2 = Number(prompt("Digite sua segunda nota (P2):"));
var media = (avaliacao1 + avaliacao2) / 2;

console.log("Número de aulas do semestre:", numerodeaulas);
console.log("Número de faltas do aluno:", numerodefaltas);
console.log("Percentual de presença do aluno:", frequencia.toFixed(2) + "%");

if (frequencia < 75) {
    console.log("Situação final do aluno: Reprovado por falta.");
} else {
    if (media >= 7) {
    console.log("Primeira nota:", avaliacao1);
    console.log("Segunda nota:", avaliacao2);
    console.log("Aprovado!");
    } else if (media >= 5 && media < 7) {
    console.log("Primeira nota:", avaliacao1);
    console.log("Segunda nota:", avaliacao2);
    var notarecuperacao = Number(prompt("Recuperação! Digite a nota da prova complementar:"));
    var novamedia = (media + notarecuperacao) / 2;
    console.log("Nota complementar (recuperação):", notarecuperacao);
    if (novamedia >= 5) {
            console.log("Aprovado");
    } else {
            console.log("Reprovado");
        }
    } else {
        console.log("Primeira nota:", avaliacao1);
        console.log("Segunda nota:", avaliacao2);
        console.log("Reprovado");
    }
}

