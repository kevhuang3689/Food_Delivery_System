import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode
} from "react";

import { User } from "../types/User";

interface AuthContextType {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {

    const [user, setUser] = useState<User | null>(() => {

        const savedUser = localStorage.getItem("loggedInUser");

        if (savedUser) {
            try {
                return JSON.parse(savedUser) as User;
            } catch {
                localStorage.removeItem("loggedInUser");
            }
        }

        return null;
    });

    const login = (userData: User) => {

        // Do not persist the password.
        const safeUser = {
            id: userData.id,
            name: userData.name,
            email: userData.email
        } as User;

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(safeUser)
        );

        setUser(safeUser);
    };

    const logout = () => {

        localStorage.removeItem("loggedInUser");

        setUser(null);
    };

    const isAuthenticated = user !== null;

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within an AuthProvider"
        );
    }

    return context;
};