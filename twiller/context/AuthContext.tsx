 "use client"

import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "./firebase";
import { error } from "console";
import axiosInstance from "@/lib/axioslnstance.js";
import { Avatar } from "@radix-ui/react-avatar";


interface User {
    _id: string;
    username: string;
    displayName: string;
    avatar: string;
    bio?: string;
    joinedDate: string;
    email:string;
    website:string;
    location:string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    email: string,
    password: string,
    username: string,
    displayName: string
  ) => Promise<void>;
  updateProfile: (profileData: {
    displayName: string;
    bio: string;
    location: string;
    website: string;
    avatar:string;
  }) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  googlesignin: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const unsubcribe=onAuthStateChanged(auth,async(firebaseuser)=>{
      if(firebaseuser?.email){
        try {
          const res=await axiosInstance.get('/loggedinuser',{
            params:{email: firebaseuser.email}
          })
          if(res.data){
            setUser(res.data)
            localStorage.setItem("twitter-user", JSON.stringify(res.data));
          }
    setIsLoading(false);
        } catch (error) {
          console.log(error)
          logout()
        }
      }
    })
    return()=> unsubcribe()
  }, []);

  const login = async (email: string, password: string) => {
  setIsLoading(true);
  const usercred=await signInWithEmailAndPassword(auth,email,password)
    const firebaseuser=usercred.user
    const res=await axiosInstance.get("/loggedinuser",{
            params:{email:firebaseuser.email}
          })
          if(res.data){
            setUser(res.data)
            localStorage.setItem("twitter-user", JSON.stringify(res.data));
          }
  // const mockUser: User = {
  //   id: "1",
  //   username: "johndoe",
  //   displayName: "John Doe",
  //   avatar:
  //     "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
  //   bio: "Software developer passionate about building great products",
  //   joinedDate: "April 2024",
  // };

  setIsLoading(false);
};

const signup = async (email: string, password: string, username:string,displayName:string) => {
  setIsLoading(true);
  const usercred=await createUserWithEmailAndPassword(auth,email,password)
  const user=usercred.user
  const newuser: any = {
    username,
    displayName,
    avatar:user.photoURL || "",
    email:user.email,
  };
  const res=await axiosInstance.post('/register',newuser)
  if(res.data){
            setUser(res.data)
            localStorage.setItem("twitter-user", JSON.stringify(res.data));
          }

  // const mockUser: User = {
  //   id: "1",
  //   username: username,
  //   displayName: displayName,
  //   avatar:
  //     "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
  //   bio: "Software developer passionate about building great products",
  //   joinedDate: "April 2024",
  // };

  setIsLoading(false);
};
const logout = async () => {
    setUser(null);
    await signOut(auth)
    localStorage.removeItem("twitter-user");
};
const updateProfile = async (profileData: {
  displayName: string;
  bio: string;
  location: string;
  website: string;
  avatar:string;
}) => {
  if (!user) return;

  setIsLoading(true);
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const updatedUser :User = {
    ...user,
    ...profileData
  };
const res=await axiosInstance.patch(`/userupdate/${user.email}`,updatedUser)
if(res.data){
   
  setUser(updatedUser);
  localStorage.setItem("twitter-user", JSON.stringify(updatedUser));
}
  setIsLoading(false);
};

const googlesignin=async()=>{
  setIsLoading(true)
  const googleauthprovider = new GoogleAuthProvider()
  const result=await signInWithPopup(auth,googleauthprovider)
  const firebaseuser=result.user
  if(firebaseuser.email){
    const res=await axiosInstance.get("/loggedinuser",{
            params:{email:firebaseuser.email}
          })
          if(res.data){
            setUser(res.data)
            localStorage.setItem("twitter-user", JSON.stringify(res.data));
          }else{
const newuser: any = {
    username:firebaseuser.email.split('@')[0],
    displayName:firebaseuser.displayName||"User",
    avatar:firebaseuser.photoURL || "",
    email:firebaseuser.email,
  };
  const res=await axiosInstance.post('/register',newuser)
  if(res.data){
            setUser(res.data)
            localStorage.setItem("twitter-user", JSON.stringify(res.data));
          }
          }
  }
  setIsLoading(false)
  
}

return (
  <AuthContext.Provider
    value={{ user, login, signup, updateProfile, logout, isLoading, googlesignin }}
  >
    {children}
  </AuthContext.Provider>
);


};
