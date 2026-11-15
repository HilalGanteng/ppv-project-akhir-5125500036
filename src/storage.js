export function ambilDataStorage(key, defaultVal) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultVal;
}

export function simpanDataStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}