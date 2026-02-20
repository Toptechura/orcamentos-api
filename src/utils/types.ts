export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface DateRange {
  startDate: Date;
  endDate: Date;
}

export enum StatusEnum {
  RASCUNHO = 'rascunho',
  ENVIADO = 'enviado',
  CONFIRMADO = 'confirmado',
  CANCELADO = 'cancelado',
  CONCLUIDO = 'concluido',
}

export interface AuthUser {
  id: string;
  email: string;
  role: 'admin';
}

export interface SequentialNumber {
  prefix: string;
  number: number;
  date: Date;
}
