import React, { createContext, useState } from "react";

type AuthType = {
  userToken: string | null;
  signIn: () => void;
  signOut: () => void;
};

export const AuthContext = createContext<AuthType>({
  userToken: null,
  signIn: () => {},
  signOut: () => {},
});

export const AuthProvider = ({ children }: any) => {

  const [userToken, setUserToken] = useState<string | null>(null);

  const signIn = () => {
    setUserToken("logged");
  };

  const signOut = () => {
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};