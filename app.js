const selectDiasProduccion = document.getElementById("id-select-dias")
const btnCargarProduccion = document.getElementById("id-btn-cargar-produccion")
const btnPresentar = document.getElementById("id-btn-presentar-produccion")
const txtPresentarProduccion = document.getElementById("id-listado-produccion")
const btnMayorProduccion = document.getElementById("id-btn-mayor-produccion")
const txtMayorProduccion = document.getElementById("id-txt-mayor-produccion")
const btnPromedioSemanal = document.getElementById("id-btn-promedio-semanal")
const txtPromedioSemanal = document.getElementById("id-txt-promedio-semanal")
const btnMenorProduccion = document.getElementById("id-btn-menor-produccion")
const txtMenorProduccion = document.getElementById("id-txt-menor-produccion")
const btnMayorAlPromedio = document.getElementById("id-btn-mayor-al-promedio")
const txtMayorAlPromedio = document.getElementById("id-txt-mayor-al-promedio")
const btnProduccionCritica = document.getElementById("id-btn-produccion-critica")
const txtProduccionCritica = document.getElementById("id-txt-produccion-critica")
const btnProduccionRepetida = document.getElementById("id-btn-produccion-repetida")
const txtProduccionRepetida = document.getElementById("id-txt-produccion-repetida")
const btnProduccionTotal = document.getElementById("id-btn-produccion-total")
const txtProduccionTotal = document.getElementById("id-txt-produccion-total")

let vectorProduccion = []

const diasSemana = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"]

btnCargarProduccion.addEventListener("click", function(e){
    const dimension = selectDiasProduccion.value
    vectorProduccion = []
    cargarProduccion(dimension)
})

btnPresentar.addEventListener("click", function(e){
    txtPresentarProduccion.value = vectorProduccion.join(",")
})

btnPromedioSemanal.addEventListener("click", function(e){
    const promedio = promedioSemanal()
    txtPromedioSemanal.value = " Promedio semanal: " + promedio
})

btnProduccionTotal.addEventListener("click", function(e){
    const total = produccionTotal()
    txtProduccionTotal.value = " Produccion total: " + total
})

btnMayorProduccion.addEventListener("click", function(e){
    const indice = mayorProduccion()
    const mayor = vectorProduccion[indice]
    const dia = diasSemana[indice]
    txtMayorProduccion.value = " Dia: " + dia + " valor: " + mayor
})

btnMenorProduccion.addEventListener("click", function(e){
    const indice = MenorProduccion()
    const menor = vectorProduccion[indice]
    const dia = diasSemana[indice]
    txtMenorProduccion.value = " Dia: " + dia + " Valor: " + menor
})

btnMayorAlPromedio.addEventListener("click", function(e){
    const cantidad = mayoralPromedio()
    txtMayorAlPromedio.value = " Mayor al promedio: " + cantidad
})

btnProduccionCritica.addEventListener("click", function(e){
    const cantidad = produccionCritica()
    txtProduccionCritica.value = " Dias criticos: " + cantidad
})

btnProduccionRepetida.addEventListener("click", function(e){
    const respuesta = produccionRepetida()
    txtProduccionRepetida.value = respuesta
})

function cargarProduccion (dimension){
    for (let i = 0; i < dimension; i++){
        const numAleatorio = Math.ceil (Math.random() * 1000);
        vectorProduccion[i] = numAleatorio;
    }
}

function produccionTotal(){
    let total = 0;
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        total = total + produccion
    }
    return total
}

function promedioSemanal (){
    let total = 0;
    let promedio = 0
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        total = total + produccion 
    }
    promedio = total/vectorProduccion.length
    return promedio
}

function MenorProduccion (){
    let menor = vectorProduccion[0];
    let index = 0
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        if (produccion < menor){
            menor = produccion
            index = i
        }
    }
    return index
}

function mayoralPromedio (){
    let total = 0;
    let promedio = 0
    let c = 0;
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        total = total + produccion
    }
    promedio = total/vectorProduccion.length
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        if(produccion > promedio){
            c++
        }
    }
    return c
}

function produccionCritica (){
    let c = 0;
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        if(produccion < 100){
            c++
        }
    }
    return c
}

function produccionRepetida(){
    let repetido = false
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        for(let j = i + 1; j < vectorProduccion.length; j++){
            const comparar = vectorProduccion[j]
            if(produccion == comparar){
                repetido = true
            }
        }
    }
    if(repetido){
    return " Hay producciones repetidas "
}
return " No hay producciones repetidas "   
}

function mayorProduccion (){
    let mayor = 0;
    let index = 0
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        if (produccion > mayor){
            mayor = produccion
            index = i
        }
    }
    return index
}
