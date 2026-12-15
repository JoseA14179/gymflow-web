export interface Client {
    id: string;
    name: string;
    email: string;
    estadoEntrenamiento: "Activo" | "Inactivo";
    objetivo: string;
}

export {};
