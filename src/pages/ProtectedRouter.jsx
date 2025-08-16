import { useEffect } from "react";
import { useAuth } from "../Context/FakeAuthContext"
import { useNavigate } from "react-router-dom";

export default function ProtectedRouter({children}) {
    const {isAuthenticate}=useAuth();
    const navigate=useNavigate();
    useEffect(()=>{
        if(!isAuthenticate)navigate('/');
    },[isAuthenticate]);
  return (
   isAuthenticate ? children : null
  )
}
