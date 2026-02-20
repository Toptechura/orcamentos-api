/**
 * Gera número sequencial com prefixo e data
 * Exemplo: ORC-2026-00001
 */
export function generateSequentialNumber(
  prefix: string,
  sequence: number,
  year: number = new Date().getFullYear()
): string {
  const paddedNumber = String(sequence).padStart(5, '0');
  return `${prefix}-${year}-${paddedNumber}`;
}

/**
 * Extrai o número sequencial de uma string formatada
 */
export function extractSequenceNumber(formatted: string): number {
  const parts = formatted.split('-');
  if (parts.length === 3) {
    return parseInt(parts[2], 10);
  }
  return 0;
}

/**
 * Formata data e hora no padrão brasileiro
 */
export function formatDateTimeBR(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'America/Sao_Paulo',
  }).format(date);
}

/**
 * Formata apenas a data no padrão brasileiro
 */
export function formatDateBR(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'America/Sao_Paulo',
  }).format(date);
}
