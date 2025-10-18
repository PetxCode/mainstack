
export interface iProps {
  user: UserData | undefined;
  isLoading: boolean
}

export interface iPropsNav {
  state: any;
  dispatch: any;
}

export interface UserData {
  first_name?: string;
  last_name?: string;
  email?: string;
}
export interface User {
  data: UserData;
}



export interface listProps {
  id?: number;
  amount?: string;
  title?: string;
}


export interface iButtonProps {
    numb?:number;
    icon:React.ReactNode;
    title:string;
    onClick?:()=>void;
    name:string
}

export interface UserWalletData {
  balance?: number;
  total_payout?: number;
  total_revenue?: number;
  pending_payout?: number;
  ledger_balance?: number;
}
export interface WalletData {
  data: UserWalletData | undefined;
}


export interface PaymentListProps {
  userWallet?: UserWalletData | undefined;
//   data?: UserWalletData | undefined;
}


interface Metadata {
  country: string;
  email: string;
  name: string;
  product_name: string;
  quantity: number;
  type: string;
}

export interface UserTransactionData {
  amount?: number;
  type?: string;
  payment_reference?: string;
  metadata: Metadata;
  date?: string;
  status?: string;

  total_revenue?: number;
  pending_payout?: number;
  ledger_balance?: number;
}
export interface TransactionListProps {
  data?: Array<UserTransactionData> | undefined;
}