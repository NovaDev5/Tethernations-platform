import { Request, response, Response } from "express";
import { User, Session } from "@supabase/supabase-js";
import { NationalCoin, UserTransactions, UserProfile } from "../config/config";
import { nationalCoins } from "../data/data";
import { SupabaseAuth } from "../services/supabaseAuth";
import { SupabaseFetch } from "../services/supabaseFetch";
import { proceesError } from "../services/Errors";

export class ServerController {
  static async servercheck(req: Request, res: Response) {
    try {
      console.log("server is active and running");
      res.status(200).json({ status: "OK" });
    } catch (error) {
      res.status(500).json({ error: error });
    }
  }

  static async signup(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const signUp_session: Session | string = await SupabaseAuth.signUp(
        email as string,
        password as string,
      );
      const access_token = (signUp_session as Session).access_token;
      if (!access_token) {
        const Error = await proceesError(signUp_session as string);
        return res.status(401).json(Error);
      }
      res.cookie("access_token", access_token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: error });
    }
  }

  static async logIn(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const LogIn_session: Session | string = await SupabaseAuth.Login(
        email as string,
        password as string,
      );
      const access_token = (LogIn_session as Session).access_token;
      if (!access_token) {
        const Error = await proceesError(LogIn_session as string);
        return res.status(401).json(Error);
      }
      res.cookie("access_token", access_token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: error });
    }
  }

  static async authenticateUser(req: Request, res: Response) {
    try {
      const token = req.cookies.access_token;
      if (!token) return res.status(401);
      const user = await SupabaseAuth.AuthUser(token);
      const emailaddress = (user as User).email;
      if (!emailaddress) {
        const Error = await proceesError(user as string);
        return res.status(401).json(Error);
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: error });
    }
  }

  static async FetchUser(req: Request, res: Response) {
    try {
      const { emailaddress } = req.query;
      const UserTransactionlist: UserTransactions[] = [];
      const userprofile = await SupabaseFetch.FetchProfile(
        emailaddress as string,
      );
      const transactions = await SupabaseFetch.FetchTransactions(
        emailaddress as string,
      );

      if (typeof userprofile === "string" && typeof transactions === "string") {
        return res.status(401);
      }
      for (const transaction of transactions!) {
        const transactionInfo: UserTransactions = {
          transactiontype: transaction.transaction_type,
          transactionrecipient: transaction.recipient_username,
          transactionamount: Number(transaction.transaction_amount),
          transactiondate: transaction.created_at,
        };
        UserTransactionlist.push(transactionInfo);
      }

      const userInfo: UserProfile = {
        email: userprofile?.email,
        username: userprofile?.username,
        accountbalance: Number(userprofile.balance),
        totalsent: Number(userprofile.totalsent),
        totalreceived: Number(userprofile.totalreceived),
        pendingtransactions: Number(userprofile.pendingtransactions),
        recenttransactions: UserTransactionlist,
      };
      res.json(userInfo);
    } catch (error) {
      console.error(error);
    }
  }
}
