/** 
 * Buscar elementos na arvore DOM
*/
const header = document.getElementsByTagName('header');
console.log(header);

const tecnologiasSection = document.getElementById('tecnologias-web');
console.log(tecnologiasSection);

const lista = document.getElementsByClassName('lista');
console.log(lista);

// comandos modernos 

const li = document.querySelector('li');
console.log(li);

const itensDaLista = document.querySelectorAll('ul li');
console.log(itensDaLista);
console.log(itensDaLista.length);
console.log(itensDaLista[0]);

/**
 * Criar elementos na arvore DOM
*/
let nav = document.createElement('nav');
document.querySelector("body")
    .appendChild(nav);

const body = document.querySelector('body');
const main = document.createElement('main');
body.insertBefore(nav, main);

/**
 * atualizar elementos na arvore DOM
 */

const section = document.querySelector('#tecnologias-web');
const ul = section.querySelector('ul');
let h2 = document.createElement('h2');

h2.innerText = 'Tecnologias Web';
h2.lang = 'pt-br';
h2.setAttribute("title", "Tecnologias Web");
h2.setAttribute('class', 'subtitulo');

listaNumeros = [1, 2, 3, 4, 5];

for (let i = 0; i < 5; i++) {
    let li = document.createElement('li');
    li.innerText = `Tecnologia ${i}`;
    listaNumeros.appendChild(li);
}

body.appendChild(listaNumeros);

/**
 * Remover elementos na arvore DOM
 */

const footer = document.querySelector('footer');
let footerRemovido = body.removeChild(footer);
console.log(footerRemovido);

//apaga todos os itens da lista
itensDaLista.forEach((d) => d.remove());