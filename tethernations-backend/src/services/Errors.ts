export const proceesError = async (errortype: string): Promise<string> => {
  if (errortype == "SignUp Error") return "Error Signing Up";
  if (errortype == "LogIn Error") {
    return "Error Logging In";
  }
  if (errortype == "User not found during authrntication")
    return "User not authenticated";

  if (errortype == "Fetch User Profile Error") return "No User Found";

  if (errortype == "User Transactions not found")
    return "User Transaction Search Error";

  return "Unable to decode error";
};
