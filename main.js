// Ejercicio 1

let edad = parseInt(prompt('Edad: '));

let cajaEdad = document.getElementById('resultado-edad');

if (isNaN(edad) || edad <= 0) {
   cajaEdad.innerHTML = 'Error: Por favor, introduce un número válido.';
} else if (edad < 18) {
   cajaEdad.innerHTML = 'No puede pasar.';
} else if (edad === 18) {
   cajaEdad.innerHTML = 'Por los pelos..';
} else {
   cajaEdad.innerHTML = 'Adelante!';
}

// Ejercicio 2

let color = prompt(
   'Elija uno de estos colores: azul, verde, rojo, amarillo o violeta',
);

let cajaColor = document.getElementById('resultado-color');

if (color !== null) {
   color = color.toLowerCase();
}

if (color === 'azul') {
   cajaColor.innerHTML = 'El mar es azul';
} else if (color === 'verde') {
   cajaColor.innerHTML = 'Las lechugas son verdes';
} else if (color === 'rojo') {
   cajaColor.innerHTML = 'La sangre es roja';
} else if (color === 'amarillo') {
   cajaColor.innerHTML = 'Los limones son amarillos';
} else if (color === 'violeta') {
   cajaColor.innerHTML = 'El color violeta es muy bonito';
} else {
   cajaColor.innerHTML = 'No has elegido un color de la lista.';
}

// Ejercicio 3

let cajaResultado = document.getElementById('resultado-lampara');

let estaEnchufada = prompt(
   'La lámpara no funciona. ¿Está enchufada? (Escribe "si" o "no")',
);

if (estaEnchufada === 'no') {
   cajaResultado.innerHTML = 'Solución: Enchufarla.';
} else if (estaEnchufada === 'si') {
   let focoQuemado = prompt('¿Foco quemado? (Escribe "si" o "no")');

   if (focoQuemado === 'si') {
      cajaResultado.innerHTML = 'Solución: Reemplazar el foco.';
   } else if (focoQuemado === 'no') {
      cajaResultado.innerHTML = 'Solución: Comprar nueva lámpara.';
   } else {
      cajaResultado.innerHTML =
         'Error: Debes responder "si" o "no" a la pregunta del foco.';
   }
} else {
   cajaResultado.innerHTML =
      'Error: Debes responder "si" o "no" a la primera pregunta.';
}
