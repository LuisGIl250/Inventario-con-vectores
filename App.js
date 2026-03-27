let miInvent = new Inventario();
miInvent.agregar(new Producto(1,"Lapiz",10,100));
miInvent.agregar(new Producto(2,"Pluma",20,100));
const BtnAdd=document.getElementById("BtnAdd");
BtnAdd.addEventListener("click",()=>{
    let codigo=document.getElementById("txtCod").value;
    let nombre=document.getElementById("txtNom").value;
    let cantidad=document.getElementById("txtCant").value;
    let costo=document.getElementById("txtCost").value;
    let producto=new Producto(codigo,nombre,cantidad,costo)
    miInvent.agregar(producto);
     let detalles=document.getElementById("detalles");
    detalles.innerHTML+=`<p>Se agrego ${nombre}</p>`;
})
const BtnList=document.getElementById("BtnList");
BtnList.addEventListener("click",()=>{
        let detalles=document.getElementById("detalles");
    detalles.innerHTML=miInvent.listar();
})
const BtnDel=document.getElementById("BtnDel");
BtnDel.addEventListener("click", ()=>{
    let codigo = document.getElementById("txtCod").value;
    let detalles = document.getElementById("detalles");
    
    let fueEliminado = miInvent.eliminar(codigo);
    
    if (fueEliminado) {
        detalles.innerHTML = `<p>Se eliminó el producto con código ${codigo}</p>`;
    } else {
        detalles.innerHTML = `<p>No se encontró el código ${codigo}</p>`;
    }
})
const BtnBuscar=document.getElementById("BtnBuscar");
BtnBuscar.addEventListener("click", ()=>{
    let codigo=document.getElementById("code").value;
    let detalles=document.getElementById("detalles");
    let resultado=miInvent.buscar(codigo);
    if(resultado !== null) {
        detalles.innerHTML = `<p>El resultado es:</p>` + resultado.infoHtml();
    } else {
        detalles.innerHTML = `<p>No se encontró el código</p>`;
    }
})
const BtnAddInicio=document.getElementById("BtnAddInicio");
BtnAddInicio.addEventListener("click", ()=>{
   let codigo = document.getElementById("txtCod").value;
    let nombre = document.getElementById("txtNom").value;
    let cantidad = document.getElementById("txtCant").value;
    let costo = document.getElementById("txtCost").value;
    
    let nuevoProducto = new Producto(codigo, nombre, cantidad, costo);
    miInvent.agregarInicio(nuevoProducto);
    
    document.getElementById("detalles").innerHTML = `<p>Se agregó ${nombre} al inicio</p>`;
})
const BtnExtraer=document.getElementById("BtnExtraer");
BtnExtraer.addEventListener("click",()=>{
   let detalles = document.getElementById("detalles");
    let extraido = miInvent.extraerPrimero();
    if(extraido !== null) {
        detalles.innerHTML = `<p>Se extrajo:</p>` + extraido.infoHtml();
    } else {
        detalles.innerHTML = `<p>El inventario está vacío</p>`;
    }
})
const BtnInsertar=document.getElementById("BtnInsertar");
BtnInsertar.addEventListener("click", ()=>{
   let codigo = document.getElementById("txtCod").value;
    let nombre = document.getElementById("txtNom").value;
    let cantidad = document.getElementById("txtCant").value;
    let costo = document.getElementById("txtCost").value;
    let posicion = parseInt(document.getElementById("Pos").value);
    let nuevoProducto = new Producto(codigo, nombre, cantidad, costo);
    let exito = miInvent.insertar(nuevoProducto, posicion);
    
    if(exito) document.getElementById("detalles").innerHTML = `<p>Insertado en posición ${posicion}</p>`;
    else document.getElementById("detalles").innerHTML = `<p>Posición inválida</p>`;
})