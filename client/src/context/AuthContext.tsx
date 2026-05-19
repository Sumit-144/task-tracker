// Imports
import { createContext, useContext, useState, ReactNode } from 'react';


// -- Types --
interface User{
    id: string;
    name: string;
    email: string;
}

interface AuthState{
    accessToken: string | null;
    user: User | null;
}

interface AuthContextValue{
    accessToken: string | null;
    user: User | null;
    login: (accessToken: string, user: User) => void;
    logout: () => void;
    setAccessToken: (token: string) => void;
}

// -- Auth context --
const AuthContext = createContext<AuthContextValue | null>(null);

// -- Provider --
export const AuthProvider = ({children} : {children: ReactNode}) => {
    const [auth, setAuth] = useState<AuthState>({
        accessToken: null,
        user: null
    });

    // Login to change auth state
    const login = (accessToken: string, user: User) => {
        setAuth({accessToken, user});
    }

    // Logout to change auth state
    const logout = () => {
        setAuth({accessToken: null, user: null});
    }

    // setAccessToken only change access token value
    const setAccessToken = (token: string) => {
        setAuth((prev) => ({...prev, accessToken: token}));
    }

    // return the provider
    return (
        <AuthContext.Provider value={{...auth, login, logout, setAccessToken}}>
            {children}
        </AuthContext.Provider>
    )
}

// -- Custom hook --
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if(!ctx){
        throw new Error("useAuth must be within an auth provider.");
    }
    return ctx;
}
