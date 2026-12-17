export { cn } from "cn"

export function normalizeName(name: string): string {
    return name
        .normalize("NFC")
        .toLowerCase()
        .replace(/[ćč]/g, "c")
        .replace(/š/g, "s")
        .replace(/đ/g, "dj")
        .replace(/ž/g, "z")
        .replace(/\s+/g, " ")
        .trim();
}