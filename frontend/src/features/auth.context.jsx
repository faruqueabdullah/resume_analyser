import { createContext, useEffect, useState } from "react";
import { getme } from "./auth/services/authServices";

export const Authcontext = createContext(null);

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getme();
        console.log(data) // ?????????????????????
        setUser(data);
      } catch (err) {
        setUser(null);
        console.log(err.message)
      } finally {
        setLoading(false);
      }
    };

    getAndSetUser();
  }, []);

  return (
    <Authcontext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </Authcontext.Provider>
  );
};

export default AuthContextProvider;
