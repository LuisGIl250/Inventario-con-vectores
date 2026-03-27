class Producto{
   constructor(codigo,nombre,cantidad,precio){
    this.codigo = codigo;
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.precio = precio;
   }
   info(){
    return "Codigo: " + this.codigo + " Nombre: " + this.nombre + " Cantidad: " + this.cantidad + " Precio: " + this.precio;
   }
   infoHtml(){
    return `
            <div>
                <h3>Codigo ${this.codigo}</h3>
                <h4>Nombre: ${this.nombre}</h4>
                <p>$${this.precio} ${this.cantidad}</p>
            </div>
    `;
   }
}