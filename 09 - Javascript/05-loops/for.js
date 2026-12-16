function fillArray(x) {
    if (typeof (x) === "number") {
        let arr = [];
        let i = 0;
        for (i; i < x; i++) {
            arr.push(i);
        }

        return arr;

    } else {
        return false;
    }
}

let arr = fillArray(20);

console.log(arr);


const usuario = {
    nome: "Ana",
    idade: 28,
    cidade: "Recife"
};


for (const [chave, valor] of Object.entries(usuario)) {
    console.log(`${chave}: ${valor}`);
}
// nome: Ana
// idade: 28
// cidade: Recife
