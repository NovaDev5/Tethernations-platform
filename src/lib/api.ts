import validator from "validator";
import {
  UserProfile,
  TransferRequest,
  TransferResponse,
  DepositRequest,
  DepositResponse,
  WithdrawalRequest,
  WithdrawalResponse,
  ProfileUpdateRequest,
  ProfileUpdateResponse,
} from "@/config/config";

const BACKEND_URL = "https://localhost:5000/api";
export const authenticateUser = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/signUp`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error(error);
  }
};

export const SignUp = async (email: string, password: string) => {
  try {
    await fetch(`${BACKEND_URL}/signUp`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });
  } catch (error) {
    console.error(error);
  }
};

export const LogIn = async (email: string, password: string) => {
  try {
    const normalizedemail = validator.normalizeEmail(email);
    if (normalizedemail) return "Invalid Email Format";
    const isEmail = validator.isEmail(email);
    if (!isEmail) return "This is not a valid Email";
    const respsonse = await fetch(`${BACKEND_URL}/logIn`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });
    const data = respsonse;
  } catch (error) {
    console.error(error);
  }

  const fetchUser = async (email: string): Promise<UserProfile | string> => {
    try {
      const response = await fetch(`${BACKEND_URL}/fetchUser`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      if (response.status !== 200 ) {
        return "Error"
      }
      const data: UserProfile = await response.json();
      return data;
    } catch (error) {
      console.error(error);
      return "Error";
    }
  };

  const transferFunds = async (
    TransferRequestdata: TransferRequest,
  ): Promise<TransferResponse | string> => {
    try {
      const response = await fetch(`${BACKEND_URL}/TransferFunds`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(TransferRequestdata),
      });

      if (response.status !== 200) return "Error"
      const data: TransferResponse = await response.json();
      return data;
    } catch (error) {
      console.error(error);
      return "Error";
    }
  };

  const DepositFunds = async (
    DepositRequestdata: DepositRequest,
  ): Promise<DepositResponse | string> => {
    try {
      const response = await fetch(`${BACKEND_URL}/DepositRequest`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(DepositRequestdata),
      });

      if (response.status !== 200) return "Error" 
      const data: DepositResponse = await response.json();
      return data;
    } catch (error) {
      console.error(error);
    }
  };

  const withdrawFunds = async (
    WithdrawalRequestdata: WithdrawalRequest,
  ): Promise<WithdrawalResponse | string> => {
    try {
      const response = await fetch(`${BACKEND_URL}/WithdrawalRequest`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(WithdrawalRequestdata),
      });
      const data: WithdrawalResponse = await response.json();
    } catch (error) {
      console.error(error);
      return "Error";
    }
  };

  const UpdateUserProfile = async (
    ProfileUpdatedata: ProfileUpdateRequest,
  ): Promise<ProfileUpdateResponse | string> => {
    try {
      const response = await fetch(`${BACKEND_URL}/ProfileUpdate`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ProfileUpdatedata),
      });
      const data: ProfileUpdateResponse = await response.json();
      return data;
    } catch (error) {
      console.error(error);
      return "Error";
    }
  };
};
