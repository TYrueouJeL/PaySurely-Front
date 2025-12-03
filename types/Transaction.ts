export interface Transaction {
    uuid: string;
    amount: number;
    transactionDate: string;
    isRefunded: boolean;
    message: string;
    userId: string;
    cardId: string;
}