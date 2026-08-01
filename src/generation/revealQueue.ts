export const nextVisibleCount = (visible: number, total: number): number => Math.min(Math.max(0, total), visible + 1);
