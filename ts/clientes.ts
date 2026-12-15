import { getClients, saveClients } from './services/storage.services';
import { Client } from './types/client.types';

const CLIENTES_DEMO: Client[] = [
    { id: '1', name: 'María García', email: 'maria.garcia@ejemplo.com', estadoEntrenamiento: 'Inactivo', objetivo: 'Hipertrofia' },
    { id: '2', name: 'Carlos Rodríguez', email: 'carlos.rodriguez@ejemplo.com', estadoEntrenamiento: 'Activo', objetivo: 'Hipertrofia' },
    { id: '3', name: 'Ana Martínez', email: 'ana.martinez@ejemplo.com', estadoEntrenamiento: 'Activo', objetivo: 'Hipertrofia' },
    { id: '4', name: 'David López', email: 'david.lopez@ejemplo.com', estadoEntrenamiento: 'Inactivo', objetivo: 'Hipertrofia' },
];

document.addEventListener('DOMContentLoaded', () => {
    let clients: Client[] = getClients();
    if (clients.length === 0) {
        clients = CLIENTES_DEMO;
        saveClients(clients);
    }
    renderClientes(clients);

    const buscador = document.getElementById('buscar-cliente') as HTMLInputElement | null;
    buscador?.addEventListener('input', () => {
        const texto = buscador.value.trim().toLowerCase();
        const filtrados = clients.filter((client) =>
            client.name.toLowerCase().includes(texto) ||
            client.email.toLowerCase().includes(texto)
        );
        renderClientes(filtrados);
    });
});

export function renderClientes(clients: Client[]) {
    const listaClientes = document.getElementById('lista-clientes');
    if (!listaClientes) return;

    listaClientes.innerHTML = "";

    clients.forEach(client => {
        const li = document.createElement('li');
        const estadoClase = client.estadoEntrenamiento.toLowerCase();

        li.innerHTML = `
        <a href="#">
                    <div class="nombre">
                        <span>${client.name}</span>
                    </div>
                    <div class="detalles">
                        <span class="${estadoClase}">${client.estadoEntrenamiento}</span>
                        <span class="objetivo">${client.objetivo}</span>
                    </div>
                    <div class="ultima-sesion">
                        <span>Hace 3 horas</span>
                    </div>
                    <div class="menu-cliente">
                        <span class="ver-cliente" >
                            <i data-lucide="eye"></i>
                        </span>
                        <span class="editar-cliente" >
                            <i data-lucide="pencil"></i>
                        </span>
                        <span class="mensaje-cliente">
                            <i data-lucide="message-circle"></i>
                        </span>
                        <span class="eliminar-cliente">
                            <i data-lucide="trash-2"></i>
                        </span>
                    </div>
                </a>
                `;

        listaClientes.appendChild(li);
    });

    (window as unknown as { lucide?: { createIcons(): void } }).lucide?.createIcons();
}
