import useSWR from "swr";
import { getTransactions, getUser, getWallet, URL, } from "../api/api";
import type { PaymentListProps, TransactionListProps, User } from "../interfaces";


export const useGetData = () => {
  const x = `${URL}/user`;


  const { data: userData, isLoading } = useSWR<User>(
    x,
    () => {
      return getUser().then((res) => {
        return res;
      });
    },
   
  );

  return { userData, isLoading };
};

export const useGetWallet = () => {
  const x = `${URL}/wallet`;


  const { data: userWallet, isLoading } = useSWR(
    x,
    () => {
      return getWallet().then((res) => {
        return res;
      });
    },
   
  );


  return { userWallet, isLoading };
};

export const useGetTransactions = () => {
  const x = `${URL}/transactions`;
  const { data: userTransactions, isLoading } = useSWR(
    x,
    () => {
      return getTransactions().then((res) => {
    
        return res as TransactionListProps;
      });
    },
   
  );


  return { userTransactions, isLoading };
};