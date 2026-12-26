import {createContext, useContext, useState} from "react";

const AuthContext = createContext(null);

export function AuthProvider({children}){
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("user");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (error) {
            console.error("Error Loading user:", error);
            return null;
        }
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    function signUp(email, password, name) {
        try {
            setLoading(true);
            setError(null);
            if (!email || !name || !password) {
                setError("All fields are required");
                setLoading(false);
                return { success: false, error: "All fields are required" };
            }

            const existingUser = localStorage.getItem("registeredUser");
            if (existingUser) {
                const parsedUser = JSON.parse(existingUser);
                if (parsedUser.email === email.trim().toLowerCase()) {
                    setError("Email already registered");
                    setLoading(false);
                    return { success: false, error: "Email already registered" };
                }
            }

            const newUser = {
                id: Date.now().toString(),
                name: name.trim(),
                email: email.trim().toLowerCase(),
                password,
                phone: "",
                address: "",
                bio: "",
                profileImage: "",
                createdAt: new Date().toISOString(),
            };

            
            localStorage.setItem("registeredUser", JSON.stringify(newUser));

            localStorage.setItem("user", JSON.stringify(newUser));

            setUser(newUser);
            setLoading(false);
            return { success: true, user: newUser };
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "Sign up failed";
            setError(errorMsg);
            setLoading(false);
            return { success: false, error: errorMsg };
        }
    }

    function signIn(email, password) {
        try {
            setLoading(true);
            setError(null);

            const savedUser = localStorage.getItem("registeredUser");
            if (!savedUser) {
                const errorMessage = "User not found. Please sign up first.";
                setError(errorMessage);
                setLoading(false);
                return false;
            }

            const parsedUser = JSON.parse(savedUser);
            if (
                parsedUser.email === email.trim().toLowerCase() &&
                parsedUser.password === password
            ) {
                localStorage.setItem("user", JSON.stringify(parsedUser));
                setUser(parsedUser);
                setLoading(false);
                return true;
            }

            setError("Invalid Email or Password");
            setLoading(false);
            return false;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Sign in failed";
            setError(errorMessage);
            setLoading(false);
            return false;
        }
    }

    function signOut(){
        localStorage.removeItem("user")
        setUser(null)
    }

    
    function updateProfile(update){
        if(!user){
            return {success: false, error: "Not Signed In"}
        }


        const updateUser = {...user, ...update}

        localStorage.setItem("user", JSON.stringify(updateUser))
        localStorage.setItem("registeredUser", JSON.stringify(updateUser))

        setUser(updateUser)

        return {success: true, user: updateUser};
    }

    const value = {
        user,
        loading,
        error,
        signUp,
        signIn,
        signOut,
        updateProfile,
    };

    return (
           <AuthContext.Provider value={value}>
            {children}
           </AuthContext.Provider>
        );
}
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}