import axios from "axios"
import type { PaymentListProps, TransactionListProps, User } from "../interfaces";


export const URL = "https://fe-task-api.mainstack.io";



export const getUser = async (): Promise<User> => {
  try {
    const res = await axios.get(`${URL}/user`);
    return res as User;
  } catch (error) {
    throw error;
  }
};

export const getWallet = async () => {
  try {
    
    return await axios.get(`${URL}/wallet`).then((res: any) => {
      return res;
    });

  
  } catch (error) {
    return error;
  }
};

export const getTransactions = async () => {
  try {
    
    return await axios
      .get(`${URL}/transactions`)
      .then((res) => {
       
        return res as TransactionListProps;
      });
  } catch (error) {
    return error;
  }
};