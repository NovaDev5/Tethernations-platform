import { User, Session } from "@supabase/supabase-js";
import { supabase_Client } from "./supabaseClient";
import { Errors } from "../config/config";

export class SupabaseAuth {
  static async signUp(
    email: string,
    password: string,
  ): Promise<Session | string> {
    try {
      const { data, error } = await supabase_Client.auth.signUp({
        email,
        password,
      });

      if (error) return "SignUp Error";
      return data.session!;
    } catch (error) {
      console.error(error);
      return "Error with SignUp";
    }
  }

  static async Login(
    email: string,
    password: string,
  ): Promise<Session | string> {
    try {
      const { data, error } = await supabase_Client.auth.signInWithPassword({
        email,
        password,
      });

      if (error) return "LogIn Error";
      return data.session;
    } catch (error) {
      console.error(error);
      return "Error with Login";
    }
  }

  static async AuthUser(token: string): Promise<User | string> {
    try {
      const { data, error } = await supabase_Client.auth.getUser(token);
      if (error) return "User not found during authrntication";
      const user: User = data.user;
      return user;
    } catch (error) {
      console.error(error);
      return "Error with authentication";
    }
  }
}
