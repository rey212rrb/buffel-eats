function cargarComandas() {
    const contenedor = document.getElementById('contenedor-comandas');
    const historial = JSON.parse(localStorage.getItem("historial_pedidos")) || [];

    if (historial.length === 0) {
        contenedor.innerHTML = "<p class='text-muted text-center py-5'>No hay pedidos aún.</p>";
        return;
    }

    contenedor.innerHTML = historial.map(p => {
        
        const esCompletado = p.estado === "Completado";
        
        return `
            <div class="col-md-6 col-lg-4 mb-3">
                <div class="card shadow-sm border-0" style="border-radius: 15px;">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h6 class="fw-bold text-dark mb-0">Pedido #${p.idOrden}</h6>
                            <span class="badge ${esCompletado ? 'bg-success' : 'bg-warning text-dark'}">
                                ${p.estado}
                            </span>
                        </div>
                        <p class="small mb-1"><strong>Cuenta:</strong> ${p.cuenta}</p>
                        <p class="small mb-3"><strong>Total:</strong> ${p.total}</p>
                        
                        <button 
                            onclick="marcarCompletado(${p.idOrden})" 
                            class="btn ${esCompletado ? 'btn-secondary' : 'btn-success'} w-100 rounded-pill fw-bold btn-sm"
                            ${esCompletado ? 'disabled' : ''}>
                            ${esCompletado ? 'Pedido Entregado' : 'Marcar como Preparado'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function marcarCompletado(id) {
    let historial = JSON.parse(localStorage.getItem("historial_pedidos")) || [];
    
    historial = historial.map(p => {
        if (p.idOrden === id) {
            p.estado = "Completado";
        }
        return p;
    });

    localStorage.setItem("historial_pedidos", JSON.stringify(historial));
    
    let ultima = JSON.parse(localStorage.getItem("ultima_orden"));
    if(ultima && ultima.idOrden === id) {
        ultima.estado = "Completado";
        localStorage.setItem("ultima_orden", JSON.stringify(ultima));
    }

    cargarComandas();
}

setInterval(cargarComandas, 5000);
document.addEventListener('DOMContentLoaded', cargarComandas);