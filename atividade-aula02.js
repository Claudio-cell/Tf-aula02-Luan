// String
let texto = "Olá, mundo";

// Number
let numero = 31;

// Boolean
let ativo = true;

// Undefined
let indefinido;

// Null
let vazio = null;

// BigInt
let numeroGrande = 90046573n;

// Symbol
let identificador = Symbol("id");

// Exibindo no console
console.log("String:", texto);
console.log("Number:", numero);
console.log("Boolean:", ativo);
console.log("Undefined:", indefinido);
console.log("Null:", vazio);
console.log("BigInt:", numeroGrande);
console.log("Symbol:", identificador);

///////////////////////////////////// BigInt: criar um número grande com n, imprimir valor e typeof.

const grande = 20102025n;

console.log (grande);
console.log (typeof grande);

///////////////////////////////////// Symbol: criar dois Symbol("id"), comparar com === e imprimir o typeof.

const a = Symbol("id");
const b = Symbol("id");

console.log(a === b); // False
console.log(typeof a); // Symbol

//////////////////////////////////// Operadores matemáticos, lógicos e comparação

console.log (2*2); // 4
console.log (4/2); // 2
console.log (true && true); // True
console.log (true || false); // True
console.log (2 == '2'); // True 
console.log (2 == '20'); // False

//////////////////////////////////// Concatenação e conversão dinâmica

console.log (2 + (+"2")); // O operador + antes da string ele converte o ("2") como numero e executa a soma
console.log (32 + (+"100")); // ocorre o mesmo processor colocando o operador + antes da string

//////////////////////////////////// Escopo léxico e blocos {}

{
    console.log("Estou dentro de um bloco"); // {} sozinho cria um bloco de código em JavaScript
}

console.log("Estou fora do bloco");

if (true) {
    var mensagem = "Eu fui declarada dentro do if";
}

console.log(mensagem);

//////////////////////////////////// Shadowing com const

const bloco = "valor";

{
    console.log("Dentro do bloco:", bloco);
}

console.log("Fora do bloco:", bloco);

const bloco = "valor";

// Constante fora do bloco
const bloco = "valor";

if (true) {
    console.log("Dentro do if (antes do bloco interno):", bloco);

    {
        const bloco = "outro valor";
        console.log("Dentro do bloco interno:", bloco);
    }
    console.log("Dentro do if (depois do bloco interno):", bloco);
}

//////////////////////////////////// Imutabilidade

let texto = "corinthans";

texto.toUpperCase();

console.log(texto);


let texto = "timao";

texto = texto.toUpperCase();

console.log(texto);

//////////////////////////////////// Assincronismo com setTimeout

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

// Exemplo com dois setTimeout

console.log("Início");

setTimeout(() => {
    console.log("Timeout 0ms");
}, 0);

setTimeout(() => {
    console.log("Timeout 100ms");
}, 100);

console.log("Fim");

// Ordem real de execução:
// 1. "Início" é impresso imediatamente
// 2. "Fim" é impresso logo em seguida
// 3. "Timeout 0ms" é executado depois que o código síncrono termina
// 4. "Timeout 100ms" é executado aproximadamente 100ms depois 

// Explicação rápida
console.log("setTimeout entra na fila e roda depois do código atual");

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

// Ordem real de execução:
// 1. "setTimeout entra na fila e roda depois do código atual" é impresso
// 2. "A" é impresso imediatamente
// 3. "C" é impresso em seguida
// 4. "B" é impresso por último, mesmo com delay 0,
//Porque setTimeout coloca a função na fila de tarefas,
//Que só é executada depois que o código síncrono termina











