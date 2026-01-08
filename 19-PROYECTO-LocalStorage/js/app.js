// Variables
const form = document.querySelector('#formulario');
const divListaTweets = document.querySelector('#lista-tweets');
let tweets = [];

// Event Listeners
eventListeners();

function eventListeners() {
    // 1º. evento del usuario agregando un tweet!
    form.addEventListener('submit', agregarTweet); // Cuando ocurre un evento, JavaScript crea un objeto event y lo pasa como argumento a la función callback. 

    // evento enter en el input
    const inputTweet = document.querySelector('#tweet');
    inputTweet.addEventListener('keydown', function(e) { // (e) Contiene qué tecla presionó el usuario
        if (e.key === 'Enter') {
            e.preventDefault();
            form.requestSubmit();
        }
    })

    // 2º. cuando el documento esta listo 
    document.addEventListener('DOMContentLoaded', () => { 
        tweets = JSON.parse( localStorage.getItem('tweets')) || []; // JSON.parse() 📄 Texto en un 🧠  Array de objetos JS reales . localStorage.getItem → solo obtiene información
        console.log(tweets);
        crearHTML();
    })
}


// Funciones
function agregarTweet(e) { // e es el objeto evento,es un contenedor de datos y funciones, solo contiene la informacion  sobre el submit, no la instrucciones, esas van dentro de {} 
    e.preventDefault(); // e solo es necesario si quieres información o control del evento
    // prevent.. es solo para verlo, si lo quitas recarga y hace q no veas el string porque se refresca

    // console.log('Agregando Tweets')

    const tweet = document.querySelector('#tweet').value.replace(/[\n\r]/g,'').trim();
    // Una variable local es una variable que solo existe dentro de la función donde se declara. No puede ser usada fuera de esa función.

    // Validación estricta
    if (!tweet) { // "" (vacío) → se convierte en false , !false → true
        mostrarError('El mensaje no puede ir vacío'); // le pasamos un string como argumento.

        return; // para detener la función, no se agrega ningún tweet vacío..
        // Evita que se ejecuten más líneas de código, return siempre va dentro de una funcion nunca fuera
    }

    const tweetObj = {
        id: Date.now(),
        tweet: tweet // propiedad: valor, tweet variable que ya tenías, que contiene el texto que escribió el usuario. tweet: tweet // el texto del tweet
    }

    // Añadir al array tweets
    tweets = [...tweets, tweetObj];

    // Una vez agregado vamos a crear el HTML
    crearHTML();

    // Después de crear el html o llamar a esta funcion y generar el tweet del objeto, reiniciamos el formulario que no quede dentro el texto
    form.reset();
}

// Mostrar mensaje de error
function mostrarError(error) { // Ese string viaja a la función y se recibe como el parámetro error
    const mensajeError = document.createElement('p');
    mensajeError.textContent = error; // El <p> ahora contiene "El mensaje no puede ir vacío"
    mensajeError.classList.add('error'); // .classList.add añade una clase, Esto es igual que poner en HTML: <p class="error"></p> Ahora el párrafo puede tomar el estilo CSS que hayas definido para .error

    // Insertarlo en el Contenido
    const contenido = document.querySelector('#contenido');
    contenido.appendChild(mensajeError);

    setTimeout(() => {
        mensajeError.remove();
    }, 3000);
}

 // Muestra un listado de los tweets 
 function crearHTML() {

    limpiarHTML() //aqui estoy arriba para borrar primero

    if(tweets.length > 0) { // si tweets no tiene nada
        tweets.forEach( tweet => {
            //Agregar un boton de eliminar
            const btnEliminar = document.createElement('a');
            btnEliminar.classList.add('borrar-tweet');
            btnEliminar.innerText = 'X';

            // Añadir la función de eliminar
            btnEliminar.onclick = () => {
                borrarTweet(tweet.id);
            }

            // Crear el html
            const li = document.createElement('li');

            // Añadir el texto
            li.innerText = tweet.tweet;

            //una vez asignado el texto, mostramos el botón
            li.appendChild(btnEliminar);

            // insertarlo en el html
            divListaTweets.appendChild(li);
        });
    } // una vez que se muestran todos los tweets llamo a la funcion sincronizarStorage para guardar

    sincronizarStorage();
 
}

// Agrega los Tweets actuales a LocalStorage
function sincronizarStorage() { // Tu variable tweets NO es un string.
// Normalmente es un array de objetos, Pero localStorage NO sabe guardar arrays ni objetos, solo guarda strings(textos) Solución: JSON.stringify() convierte cualquier estructura JS en un string.
    localStorage.setItem('tweets',JSON.stringify(tweets))
}
// Elimina un tweet
function borrarTweet(id) {
    tweets = tweets.filter( tweet => tweet.id !== id);

    crearHTML();
}


// Hacer que no se repita el texto en el html
function limpiarHTML() { // lo pongo arriba para que borre primero
    while(divListaTweets.firstChild) {
        divListaTweets.removeChild(divListaTweets.firstChild);//"oye divListaTeets, borra a tu hijo, a cual? al primero" el metodo .removeChild necesita entre parentesis al padre para saber que hijo borrar
    }
}



// la funcion callback es una que se ejecuta por medio de un addeventlistener     (una función que NO ejecutas tú directamente, sino que se le pasa a otra función o sistema para que la ejecute cuando ocurra algo No importa si es un addEventListener, un setTimeout, o cualquier otra situación: si la función la ejecuta otro, es un callback)
// En tu caso con addEventListener ..formulario.addEventListener('submit', agregarTweet);No la ejecutas tú (no hay paréntesis ())

// Una función callback es una función que NO ejecutas tú, sino que se la pasas a otra función para que la ejecute más tarde.
// 👉 Función sin paréntesis = referencia = callback potencial.

// agregarTweet  👉 función callback, la función que se ejecutará cuando ocurra el evento.
// (e) 👉 parámetro de la función donde se recibe el objeto evento.


//  Piensa en el objeto e como un frasco que el navegador te entrega automáticamente cuando ocurre un evento:

// Frasco: e
// -------------------
// Propiedades:
// - type → "submit"
// - target → <form>
// - bubbles → true
// - cancelable → true

// Métodos (funciones dentro del frasco):
// - preventDefault()
// - stopPropagation()