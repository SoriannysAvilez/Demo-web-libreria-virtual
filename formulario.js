//Funcion flecha (anonima) de inicio 
document.addEventListener("DOMContentLoaded", () => {
  
//Se obtienne los elementos del formulario y se guardan en las constantes//
  //formulario principal e inputs
  const form = document.getElementById("formRegistro");

  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const password2 = document.getElementById("password2");
  const terminos = document.getElementById("terminos");

  //Mensajes de error//
  const errorNombre = document.getElementById("error-nombre");
  const errorEmail = document.getElementById("error-email");
  const errorPassword = document.getElementById("error-password");
  const errorPassword2 = document.getElementById("error-password2");
  const errorTerminos = document.getElementById("error-terminos");


//FUNCION PRINCIPAL
  // Se añade un detector de eventos (para el evento sumit)
  form.addEventListener("submit", function (e) {  
    let valido = true;

    //Reinicio de errores 
    // Limpieza de los msjs anteriores de error
    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorPassword.textContent = "";
    errorPassword2.textContent = "";
    errorTerminos.textContent = "";

    //Se quitan los estilos de errores del input (elimina el color del borde a limpio)
    nombre.classList.remove("input-error");
    email.classList.remove("input-error");
    password.classList.remove("input-error");
    password2.classList.remove("input-error");


  // Validación Nombre (no vacío, solo letras, al menos un espacio)
    const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúÑñ]+)+$/;
    if (nombre.value.trim() === "" || !nombreRegex.test(nombre.value.trim())) {
      errorNombre.textContent = "⚠️ Ingresa un nombre válido (solo letras y al menos dos palabras).";
      nombre.classList.add("input-error");
      valido = false;
    }

    // Validación Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      errorEmail.textContent = "⚠️ Ingresa un correo válido.";
      email.classList.add("input-error");
      valido = false;
    }

    // Validación Contraseña
    if (password.value.length < 8) {
      errorPassword.textContent = "⚠️ La contraseña debe tener mínimo 8 caracteres.";
      password.classList.add("input-error");
      valido = false;
    }

    // Confirmar Contraseña
    if (password.value !== password2.value) {
      errorPassword2.textContent = "⚠️ Las contraseñas no coinciden.";
      password2.classList.add("input-error");
      valido = false;
    }

    // Validación Términos y condiciones
    if (!terminos.checked) {
      errorTerminos.textContent = "⚠️ Debes aceptar los términos y condiciones.";
      valido = false;
    }


    if (!valido) {
      e.preventDefault(); // Evita enviar el formulario si hay errores
    }
  });


 // ====== MODAL DE TÉRMINOS ====== //

 //se declaran constantes para guardar los elemntos del modal
  const abrir = document.getElementById("abrirTerminos");
  const modal = document.getElementById("modalTerminos");
  const cerrar = modal.querySelector(".cerrar");

  // Abrir modal
  abrir.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "block"; //para que el modal sea visible
  });

  // Cerrar modal con la X
  cerrar.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Cerrar modal al hacer clic fuera
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

});




