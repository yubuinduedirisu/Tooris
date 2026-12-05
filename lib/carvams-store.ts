export function getCarvamsStore() {
  const g = global as any;
  g.__carvams ??= new Map();
  return g.__carvams as Map<string, any>;
}
