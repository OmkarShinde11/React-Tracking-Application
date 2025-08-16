import { createContext, useContext, useReducer } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext=createContext();
// const navigate=useNavigate();

const initialState={user:null,isAuthenticate:false};

const FAKE_USER = {
    name: "Jack",
    email: "jack@example.com",
    password: "qwerty",
    avatar: "https://i.pravatar.cc/100?u=zz",
  };

function reducer(state,action){
    switch(action.type){
        case 'login':
            return {
                ...state,user:action.payload,isAuthenticate:true,
            };
        case 'logout':
            return {...state,user:null,isAuthenticate:false};
        
        default:
            throw new Error('Unknown action type');

    }
}

function AuthProvider({children}){
    const [state,dispatch]=useReducer(reducer,initialState);
    const {user,isAuthenticate,loading}=state;

    function login(email,password){
        if(email===FAKE_USER.email && password === FAKE_USER.password)dispatch({type:'login',payload:FAKE_USER});
        // navigate('/')
    }

    function logout(){
        dispatch({type:'logout'});
    }
    return (
        <AuthContext.Provider value={{
            user,isAuthenticate,login,logout
        }}>{children}</AuthContext.Provider>
    )
};

function useAuth(){
    const context=useContext(AuthContext);
    return context;
}

export { AuthProvider, useAuth};