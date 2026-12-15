const STORAGE_KEY = 'gymflow_clients';
export function getClients() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data)
        return [];
    try {
        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}
export function saveClients(clients) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
}
