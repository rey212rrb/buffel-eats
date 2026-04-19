//Función para incluir header y footer
function incluirComponentes() {
    //Header
    fetch('components/header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header-placeholder').innerHTML = data;
        
        actualizarContadorCarrito(); 
    });
    //Footer
    fetch('components/footer.html')
    .then(response => response.text())
    .then(data => document.getElementById('footer-placeholder').innerHTML = data);
}

function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const contador = document.getElementById('contador-articulos');
    if (contador) {
        contador.textContent = `${carrito.length} artículos`;
    }
}

window.onload = incluirComponentes;