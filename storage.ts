export function save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

export function load<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    if (item === null) {
        return null;
    }
    return JSON.parse(item) as T;
}
