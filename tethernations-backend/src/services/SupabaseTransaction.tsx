import { supabase_Client } from "./supabaseClient";

export class SupabaseTransactions {
  static async FundsTransfer(
    sendersemail: string,
    recipientusername: string,
    transferamount: number,
    transactionreferrence: string,
  ): Promise<string> {
    try {
      const { data, error } = await supabase_Client.rpc("transfer_funds", {
        p_amount: transferamount,
        p_recipientusername: recipientusername,
        p_senderemail: sendersemail,
        p_transfer_reference: transactionreferrence,
      });

      if (error) return "Error";
      return "Transfer Success";
    } catch (error) {
      console.error(error);
      return "";
    }
  }

  static async DepositFunds(
    depositemail: string,
    depositamount: number,
    deposittype: string,
    depositnote: string,
  ) {
    try {
      const { data, error } = await supabase_Client
        .from("Deposit")
        .insert({
          user_email: depositemail,
          deposit_amount: depositamount,
          deposit_type: deposittype,
        })
        .select();
      if (error) return "Error";
      return "Deposit Success";
    } catch (error) {
      console.error(error);
    }
  }
}
