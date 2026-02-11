//Primero son las inportaciones y luego las variables, despues los metodos y por ultimo los eventos


// const parrafo = document.querySelector('p');
// const porClase = document.querySelector('.texto');
// const nodoElemento = document.querySelectorAll('p');
// const documento = document.querySelector('#documento');
// const curso = document.createElement('p');
const body = document.querySelector('body');
// const formulario = document.querySelector('form');
// const nombre = document.querySelector('#Nombre');
const tareas = document.querySelector('#tareas');
const formulario = document.querySelector('.formulario');
const titulos = document.querySelector('#Titulo');
const cuerpos = document.querySelector('#Cuerpo');

// console.log(document);

// console.log(parrafo);
// parrafo.textContent = 'Me duele el corazon, por la falta de tu amor';

// console.log(porClase);
// porClase.textContent = 'Adios amor me voy de ti y esta vez para siempre';

// console.log(nodoElemento);
// for (let i = 0; i < nodoElemento.length; i++) {
//     console.log(nodoElemento[i]);
// }

// documento.textContent = '110407770777';
// console.log(documento);

// curso.textContent = 'ADSO 2994281 :)';
// body.appendChild(curso);
// documento.addEventListener('click', funcion = () => {
//     body.classList.toggle('bg');
// })

// formulario.addEventListener('submit', tomar = (palabra) =>{
//     palabra.preventDefault();
//     console.log(nombre.value);

//     if (nombre.value == ""){
//         nombre.classList.add('error');
//         alert('El campo esta vacio, por favor ingresa un dato');
//     }
//     else{
//         alert('Hola ' + nombre.value);

//         let tarea = document.createElement('p');
//         tarea.textContent = nombre.value;
//         tareas.appendChild(tarea);
//     }
// })

formulario.addEventListener('submit', (datos) => { //Evento que se activa al enviar el formulario
    datos.preventDefault();

    let valorNullTitulos = (titulos.value.trim() == "") ? true : false, valorNullCuerpos = (cuerpos.value.trim() == "") ? true : false; //Utilizamos un operador ternario para validar si los campos estan vacios

    if (valorNullTitulos && valorNullCuerpos ){ //Condicion que valida si ambos campos estan vacios
        titulos.classList.add('error'); //Agregamos la clase error a los dos campos
        cuerpos.classList.add('error');
        alert('Los campos estan vacios, por favor ingresa un dato'); //Alerta que indica que ambos campos estan vacios
    }
    else if (valorNullTitulos){ //Condicion que valida si el campo titulo esta vacio
        cuerpos.classList.remove('error'); //Removemos la clase error del campo cuerpo en caso de que este no este vacio
        titulos.classList.add('error'); //Agregamos la clase error al campo titulo
        alert('El campo titulo esta vacio, por favor ingresa un dato'); //Alerta que indica que el campo titulo esta vacio
    }
    else if (valorNullCuerpos){ //Condicion que valida si el campo cuerpo esta vacio
        titulos.classList.remove('error'); //Removemos la clase error del campo titulo en caso de que este no este vacio
        cuerpos.classList.add('error');
        alert('El campo cuerpo esta vacio, por favor ingresa un dato');
    }
    else{
        alert('Tarea creada con exito'); //Alerta que indica que la tarea se creo con exito
        let tarea = document.createElement('p'); //Creamos un elemento de tipo parrafo
        tarea.textContent = `Titulo: ${titulos.value} - Cuerpo: ${cuerpos.value}`; //Asignamos el contenido del parrafo con los valores de los campos titulo y cuerpo
        tareas.appendChild(tarea); //Agregamos el parrafo al contenedor de tareas

        formulario.reset(); //Reseteamos el formulario para que los campos queden vacios
        cuerpos.classList.remove('error'); //Removemos la clase error de ambos campos en caso de que anteriormente alguno estuviera vacio
        titulos.classList.remove('error');
    }
    
})



