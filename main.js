let fullJson = {};

window.addEventListener('DOMContentLoaded', () => {
    fetch('get_form_data.php')
        .then(res => res.json())
        .then(data => {
            fullJson = data;
            populate();
        });
});

function populate() {
    const sucursal = document.getElementById('sucursal');
    const material = document.getElementById('checkbox-group');
    const moneda = document.getElementById('moneda');
    const bodega = document.getElementById('bodega');


    fullJson.sucursales.forEach(s => sucursal.innerHTML += `<option value="${s.id}">${s.nombre}</option>`);
    fullJson.bodegas.forEach(b => bodega.innerHTML += `<option value="${b.id}">${b.nombre}</option>`);
    fullJson.monedas.forEach(m => moneda.innerHTML += `<option value="${m.id}">${m.nombre}</option>`);
    fullJson.materiales.forEach(mat => {
        material.innerHTML += `
            <input type="checkbox" name="material[]" value="${mat.id}"> <label class="material" for=${mat.nombre}>${mat.nombre}</label> 
        `;
    });
}

document.getElementById('sucursal').addEventListener('change', function() {
    const bodega = document.getElementById('bodega');
    const selectedSucursal = this.value;
    bodega.innerHTML = '<option value="" selected hidden>Seleccione una bodega</option>';
    bodega.innerHTML += '<option value="">--</option>';
    if(!selectedSucursal){

        fullJson.bodegas.forEach(b => bodega.innerHTML += `<option value="${b.id}">${b.nombre}</option>`);
        return;
}
    
    const filtered = fullJson.bodegas.filter(b => b.sucursal_id == selectedSucursal);
    filtered.forEach(b => bodega.innerHTML += `<option value="${b.id}">${b.nombre}</option>`);
});

document.getElementById('bodega').addEventListener('change', function() {
    const sucursalSelect = document.getElementById('sucursal');
    const selectedBodegaId = this.value;

    const selectedBodegaObj = fullJson.bodegas.find(b => b.id == selectedBodegaId);

    if (selectedBodegaObj) {
        sucursalSelect.value = selectedBodegaObj.sucursal_id;
    }

});

document.getElementById('main-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const errors = [];
    const codigo = document.getElementById('codigo').value;
    const nombre = document.getElementById('nombre').value;
    const precio = document.getElementById('precio').value;
    const sucursal = document.getElementById('sucursal').value;
    const bodega = document.getElementById('bodega').value;
    const moneda = document.getElementById('moneda').value;
    const descripcion = document.getElementById('descripcion').value;
    const material = document.querySelectorAll('input[name="material[]"]:checked');
    

    
    
    if (material.length < 2) errors.push("Seleccione al menos 2 materiales.");
    
    if (!codigo) {
        errors.push("El código del producto no puede estar en blanco.")
    }else{
        if (codigo.length < 5 || codigo.length > 15) errors.push("Codigo debe tener al menos 5 caracteres y máximo 15.");
    }
    if (!nombre) {
        errors.push("El nombre del producto no puede estar en blanco.");
    }else{
        if (nombre.length < 2 || nombre.length > 50) errors.push("Nombre debe tener al menos 2 caracteres y máximo 50.");
    }

    if (!precio){
        errors.push("El precio del producto no puede estar en blanco.");
    }else{
        const regexPrecio = /^\d+(\.\d{1,2})?$/;
        if(!regexPrecio.test(precio)){
            errors.push("El precio debe ser un número positivo con un max. de dos decimales ");
        }
    }

    if (!sucursal) errors.push("La sucursal del producto no puede estar en blanco.");
    if (!bodega) errors.push("La bodega del producto no puede estar en blanco.");
    if (!moneda) errors.push("La moneda del producto no puede estar en blanco.");
    if (!descripcion) {
        errors.push("La descripcion del producto no puede estar en blanco.");
    } else if (descripcion.length < 10 || descripcion.length > 1000){
        errors.push("La descripcion debe entre 10 y 1000 caracteres.");
    }


    if (errors.length > 0) {
        alert(errors.join("\n"));
        return; 
    }

    const formData = new FormData(this);
    fetch('save_product.php', { method: 'POST', body: formData })
        .then(r => r.text())
        .then(msg => alert(msg));
});