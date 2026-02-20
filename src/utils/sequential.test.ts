import { generateSequentialNumber, extractSequenceNumber } from './sequential';

describe('Sequential Number Utils', () => {
  describe('generateSequentialNumber', () => {
    it('deve gerar número sequencial com formato correto', () => {
      const result = generateSequentialNumber('ORC', 1, 2026);
      expect(result).toBe('ORC-2026-00001');
    });

    it('deve padronizar números com zeros à esquerda', () => {
      const result = generateSequentialNumber('OS', 42, 2026);
      expect(result).toBe('OS-2026-00042');
    });

    it('deve usar ano atual se não fornecido', () => {
      const currentYear = new Date().getFullYear();
      const result = generateSequentialNumber('FIN', 100);
      expect(result).toContain(`-${currentYear}-`);
    });
  });

  describe('extractSequenceNumber', () => {
    it('deve extrair número sequencial corretamente', () => {
      const result = extractSequenceNumber('ORC-2026-00001');
      expect(result).toBe(1);
    });

    it('deve extrair números maiores', () => {
      const result = extractSequenceNumber('OS-2026-00999');
      expect(result).toBe(999);
    });

    it('deve retornar 0 para formato inválido', () => {
      const result = extractSequenceNumber('invalid-format');
      expect(result).toBe(0);
    });
  });
});
