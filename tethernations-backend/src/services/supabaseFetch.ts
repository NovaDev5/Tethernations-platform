import { supabase_Client } from "./supabaseClient";

export class SupabaseFetch {
  static async FetchProfile(emailaddress: string) {
    try {
      const { data: UserProfile, error } = await supabase_Client
        .from("Users")
        .select("*")
        .eq("email", emailaddress).single();

      if (error) return "Fetch User Profile Error";
      return UserProfile;
    } catch (error) {
      console.error(error);
    }
  }

  static async FetchTransactions(emailaddress: string) {
    try {
      const { data: UserTransactions, error } = await supabase_Client
        .from("Transactions")
        .select("*")
        .eq("senders_email", emailaddress);
      if (error) return "User Transactions not found";
      return UserTransactions;
    } catch (error) {
      console.error(error);
    }
  }
}
