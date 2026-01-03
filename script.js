const filmes = ["HomemDeFerro1", "HomemDeFerro2", "HomemdeFerro3"];
const notas = [9, 4, 6];


function mostrarFilmes() {
    for (let i = 0; i < filmes.length; i++) {
        let categoria;

        if (notas[i] >= 8) {
            categoria = "Bom";
        }
        else if (notas[i] >= 5 && notas[i] < 8) {
            categoria = "Razoável";

        }
        else {
            categoria = "Medíocre";
        }

        console.log(
            filmes[i] + "  Nota: " + notas[i] + " - " + categoria);


    }
}
mostrarFilmes();
// isso pode ser usado se for poucos array
notas[0] = notas[0] + 1;
notas[1] = notas[1] + 1;
notas[2] = notas[2] + 1;


console.log("Após atualização");

mostrarFilmes();

// Codigo pra vários array

for (let i = 0; i < notas.length; i++) {
    notas[i] = notas[i] + 1;
 }

console.log("Após atualização 2 ");

mostrarFilmes();



