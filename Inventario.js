class Inventario{
  constructor(){
        this.datos=[];
     
    }
    listar(){
        let listado="";
        for(let i=0; i<this.datos.length;i++){
            listado+=this.datos[i].infoHtml();
        }
        return listado;
    }
    buscar(codigo){
        let encontrado = -1;
                for (let i = 0; i < this.datos.length; i++) {
                    if (this.datos[i].codigo == codigo) {
                        encontrado = i;
                        break;
                    }
                }
                if (encontrado != -1){
                    return this.datos[encontrado];
                }
                else 
                return null;
            }
    eliminar(codigo){
                let encontrado = -1;

                for (let i = 0; i < this.datos.length; i++) {
                    if (this.datos[i].codigo == codigo) {
                        encontrado = i;
                        break;
                    }
                }
                if (encontrado !== -1) {
                    for (let i = encontrado; i < this.datos.length - 1; i++) {
                        this.datos[i] = this.datos[i + 1];
                    }
                    this.datos.pop();
                    return true;
                }
                return false;
            }
  agregar(producto){
        this.datos.push(producto);
    }
    agregarInicio(producto) {
    for (let i = this.datos.length; i > 0; i--) {
        this.datos[i] = this.datos[i - 1]; 
    }
    this.datos[0] = producto;
}
extraerPrimero() {
    if (this.datos.length === 0)
     return null;
    
    let primero = this.datos[0];
    for (let i = 0; i < this.datos.length - 1; i++) {
        this.datos[i] = this.datos[i + 1];
    }
    this.datos.pop();
    
    return primero;
}
insertar(producto, posicion) {
    if (posicion < 0 || posicion > this.datos.length) return false;

    for (let i = this.datos.length; i > posicion; i--) {
        this.datos[i] = this.datos[i - 1];
    }
    this.datos[posicion] = producto;
    return true;
}
}