const data=[
    {hora:10, pedidos:20},
    {hora:11, pedidos:70},
    {hora:12, pedidos:27},
    {hora:13, pedidos:43},
    {hora:14, pedidos:15}
];
//Modelo de datos. Array.

//data.forEach(item=>console.log(item, item.hora, item.pedidos)); //data es el array. El forEach es una funcion que se ejecuta por cada elemento. Por cada uno hace un console.log
//data.forEach(item=>console.log(item.hora)); Imprime solo "hora"
//data.forEach(item=>console.log(item.pedidos)); Imprime solo "pedidos"

const productividad = 10; //productividad es el numero de pedidos que saca un rider por hora

/*function calcularRiders(pedidos, productividad){
    return Math.ceil(pedidos/productividad);
}*/ 

const calcularRiders = (pedidos,productividad) => 
    Math.ceil(pedidos/productividad) //Funcion flecha como la de arriba.

 const capacidadMaxima = 5

data.forEach(item => { //FORMA CORRECTA
    const riders = calcularRiders(item.pedidos, productividad);
    const capacidad = capacidadMaxima > riders ? "Falta capacidad" : "OK";
    
    console.log(`A las ${item.hora} habrá ${item.pedidos} pedidos: ${riders} repartidores necesarios. Capacidad: ${capacidad}`)   
});

//FORMA INCORRECTA DE HACERLO:
//console.log("A las " + item.hora + " habra " + item.pedidos + " pedidos: " + item.pedidos/productividad + " repartidores necesarios.")
