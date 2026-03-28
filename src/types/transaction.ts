export type TransactionType = 'debit' | 'credit';

export interface Transaction {
  id: string;
  name: string;
  categoryId: string;
  amount: number;
  type: TransactionType;
  date: string;
  note?: string;
  merchant?: string;
}
