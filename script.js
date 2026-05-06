/*
const btnCredito = document.querySelector(".btnCredito");
const btnContdo = document.querySelector(".btnContdo");

const textContado = document.querySelector(".textContado");
const textCredito = document.querySelector(".textCredito");
btnCredito.addEventListener("click", () => {
  textContado.classList.add("hidden");
  textCredito.classList.remove("hidden");
});
btnContdo.addEventListener("click", () => {
  textContado.classList.remove("hidden");
  textCredito.classList.add("hidden");
});
*/
const btns = document.querySelectorAll(".btn");
const contText = document.querySelectorAll(".text");
btns.forEach((boton)=>{
  boton.addEventListener("click",(i)=>{
    const btnSeleccionado = i.currentTarget.dataset.boton;
    console.log(btnSeleccionado);
    contText.forEach((texto)=>{
      texto.classList.add("hidden");
    })
    btns.forEach((cambio)=>{
      cambio.classList.remove("border-b-2", "border-amber-300")
    })
    const btnActivo = document.querySelector(`[data-boton="${btnSeleccionado}"]`);
    btnActivo.classList.add("border-b-2", "border-amber-300")
    const activoBtn = document.querySelector(`[data-texto="${btnSeleccionado}"]`);
    activoBtn.classList.remove("hidden");
    
  })
})

const secciones = document.querySelectorAll(".section");
const btnSeccion = document.querySelectorAll(".btnSeccion")
btnSeccion.forEach((cambio) =>{
  
  cambio.addEventListener("click",function(e){
   const seccionSelec = e.currentTarget.dataset.seccion;
   const btn = e.currentTarget;
   console.log(seccionSelec)
  btnSeccion.forEach((inicio) =>{
    inicio.classList.remove("bg-amber-100","text-amber-600");
  })
  btn.classList.add("bg-amber-100","text-amber-600")
    secciones.forEach((sec) =>{
      sec.classList.add("hidden");
    })
    
   const seccionActivo = document.querySelector(`[data-seccion="${seccionSelec}"]`)
   seccionActivo.classList.remove("hidden")
  

  })
})
// Galeria Galeria
const contenedorGaleria = document.querySelector(".contenedorGaleria");
const producto = [
  {
    "id":1,
    "nombre":"Sansun Galaxi",
    "detalle":"tamño color pantalla procesador",
    "precio":250,
    "imagen":"img/motoG.png",
    "icono": "fa-solid fa-cart-arrow-down"
  },
  {
    "id":2,
    "nombre":"Moto G Pager 5",
    "detalle":"tamño color pantalla procesador",
    "precio":250,
    "imagen":"img/motoGPawer5.png",
    "icono": "fa-solid fa-cart-arrow-down"
  },
  {
    "id":3,
    "nombre":"Xiaomi Mix Fli",
    "detalle":"tamño color pantalla procesador",
    "precio":250,
    "imagen":"img/xiaomiMixFli.png",
    "icono": "fa-solid fa-cart-arrow-down"
  },
  {
    "id":4,
    "nombre":"Redmi Pro",
    "detalle":"tamño color pantalla procesador",
    "precio":250,
    "imagen":"img/redmiPro.png",
    "icono": "fa-solid fa-cart-arrow-down"
  },
  {
    "id":5,
    "nombre":"Sansun Note 3",
    "detalle":"tamño color pantalla procesador",
    "precio":250,
    "imagen":"img/SamsungNote3.png",
    "icono": "fa-solid fa-cart-arrow-down"
  }
  ];
  producto.forEach((item)=>{
    contenedorGaleria.insertAdjacentHTML("beforeend",` <div data-id="${item.id}" class="border-2 border-amber-300 text-center text-white m-2 p-2">
       <img class="w-32 flex items-center m-auto" src="${item.imagen}" />
        <h2>${item.nombre}</h3>
        <div class="flex flex-col m-auto">
         <p>${item.detalle}</p>
        </div>
        <div class="flex flex-row m-auto w-full justify-around">
         <button>$${item.precio}</button>
         <button> <i class="${item.icono}"></i></button>
        </div>
        
    </div>
    `
    );
  })
  

