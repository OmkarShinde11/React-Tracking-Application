import { createContext, useContext,useEffect,useState } from "react";
import { useParams } from "react-router-dom";

// 1 create context
const citiesContext=createContext();

// 2 add a provider
function CitiesProvider({children}){
    const [cities,setCities]=useState([]);
    const [isLoading,setLoading]=useState(false);
    const [currentCity,setCurrentCity]=useState({});
    const { id }=useParams();
    useEffect(()=>{
      fetchCities();
    },[]);

    async function fetchCities(){
      try{
        setLoading(true);
        const res=await fetch('http://localhost:8000/cities');
        const cityData=await res.json();
        setCities(cityData);
      }catch(err){
        console.log(err);
      }finally{
        setLoading(false);
      }
    }

    async function fetchSingleCity(id){
        try{
            setLoading(true);
            const res=await fetch(`http://localhost:8000/cities/${id}`);
            const data=await res.json();
            setCurrentCity(data);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }

    async function addCity(newCity){
        setLoading(true);
        try{
            const res=await fetch(`http://localhost:8000/cities/`,
            {
                method:'POST',
                body:JSON.stringify(newCity),
                headers:{
                    "Content-Type":"application/json",
                }
            }
            );
            const data=await res.json();
            fetchCities();
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }

    async function deleteCity(id){
        try{
            setLoading(true);
            await fetch(`http://localhost:8000/cities/${id}`,{
                method:'DELETE',
            });
            fetchCities();
        }catch(err){
            console.log(err);
        }
        finally{
            setLoading(false);
        }
    }

    return (
        <citiesContext.Provider value={{
            cities,
            isLoading,
            setCurrentCity,
            currentCity,
            fetchSingleCity,
            addCity,
            deleteCity
        }}>
            {children}
        </citiesContext.Provider>
    )
};

// 3. consume provider
function useCities(){
    const context=useContext(citiesContext);
    return context;
};


export { CitiesProvider,useCities };
