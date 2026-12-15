import { Client } from '../types/client.types';

const STORAGE_KEY = 'gymflow_clients';

export function getClients(): Client[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
        const parsed: unknown = JSON.parse(data);
        return Array.isArray(parsed) ? (parsed as Client[]) : [];
    } catch {
        return [];
    }
}

export function saveClients(clients: Client[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
}
