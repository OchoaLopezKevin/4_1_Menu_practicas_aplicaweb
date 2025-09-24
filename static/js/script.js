function mostrarTareas(mes) {

const tareas = {
    Septiembre: [
        {texto: ' Html - Css - Js - divisiones ', URL: 'https://misitio.com/ejercicio'},
        {texto: ' Html - Css - Js - divisiones ', URL: 'https://misitio.com/ejercicio2'}

    ],

    Octubre: [
        {texto: ' Html - Css - Js - secciones ', URL: 'https://misitio.com/ejercicio4'},
        {texto: ' Html - Css - Js - videos ', URL: 'https://misitio.com/ejercicio5'}

    ],

    Noviembre: [
        {texto: ' Html - Css - Js - barras ', URL: 'https://misitio.com/ejercicio7'},
        {texto: ' Html - Css - Js - paralelismo ', URL: 'https://misitio.com/ejercicio8'}

    ]
};

const lista = document.getElementById('lista-tareas');
lista.innerHTML = '';
lista.classList.add('oculto');

tareas[mes].forEach(tarea => {
    const li = document.createElement('li');
li.innerHTML = `<a href="${tarea.url}" target="_blank">${tarea.texto}</a>`;
lista.appendChild(li);
}); 
lista.classList.remove('oculto');
}

function mostrarMensaje(){
const comentario = document.getElementById('comentario').value;
if (comentario.trim()===''){
    alert('porfavor escribe un comentario antes de enviar.');
} else{
    alert('Gracias por tu retroalimentacion.');
    document.getElementById('comentario').value = '';
}
}

function ocultarLista(){
const lista = document.getElementById('lista-tareas')
lista.classList.add('oculto');
lista.innerHTML='';

}