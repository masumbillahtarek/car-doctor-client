import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createContext, useState } from "react";
import auth from "../firebase/firebase.config";
import { useEffect } from "react";

export const AuthContext=createContext(null)
const AuthProvider = ({children}) => {
    const[user,setUser]=useState(null)
    const createUser=(email,password)=>{
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const signIn=(email,password)=>{
        return signInWithEmailAndPassword(auth, email, password)
    }
    const logOut=()=>{
        return signOut(auth)
    }
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth, (currentUser) => {
setUser(currentUser)
});

        return()=>{
            unsubscribe()
        }
    },[])
    const valueInfo={createUser,signIn,user,logOut}
    return (
        <div>
            <AuthContext.Provider value={valueInfo}>
             {children}
            </AuthContext.Provider>
        </div>
    );
};

export default AuthProvider;