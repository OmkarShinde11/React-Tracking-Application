import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CitiesProvider } from "./Context/CitiesContext";
import { AuthProvider } from "./Context/FakeAuthContext";
import ProtectedRouter from "./pages/ProtectedRouter";
// import Homepage from "./pages/Homepage";
// import Product from "./pages/Product";
// // import Pricing from "./pages/pricing";
// import Pricing from './pages/Pricing';
// import PageNotFound from './pages/PageNotFound';
// import AppLayout from "./pages/AppLayout";
// import Login from "./pages/Login";
import CityList from "./components/CityList";
import CountryList from './components/CountryList';
import City from './components/City';
import Form from './components/Form';
import SpinnerFullPage from './components/SpinnerFullPage';
const Homepage=lazy(()=>import('./pages/Homepage'));
const Pricing=lazy(()=>import('./pages/Pricing'));
const Product=lazy(()=>import('./pages/Product'));
const AppLayout=lazy(()=>import('./pages/AppLayout'));
const Login=lazy(()=>import('./pages/Login'));
const PageNotFound=lazy(()=>import('./pages/PageNotFound'));
function App(){
  // const [cities,setCities]=useState([]);
  // const [isLoading,setLoading]=useState(false);
  // useEffect(()=>{
  //   fetchCities();
  // },[]);
  // async function fetchCities(){
  //   try{
  //     setLoading(true);
  //     const res=await fetch('http://localhost:8000/cities');
  //     const cityData=await res.json();
  //     setCities(cityData);
  //   }catch(err){
  //     console.log(err);
  //   }finally{
  //     setLoading(false);
  //   }
  // }
  return(
    <>
    <AuthProvider>
      <CitiesProvider>
        <BrowserRouter>
        <Suspense fallback={<SpinnerFullPage/>}>
          <Routes>
            <Route path="/" element={<Homepage/>}/>
            <Route path="product" element={<Product/>}/>
            <Route path="pricing" element={<Pricing/>}/>
            <Route path="app" element={
              <ProtectedRouter>
                <AppLayout/>
              </ProtectedRouter>
            }>
              {/* this is an e.g. of child route or nested route */}
              <Route index element={<Navigate replace  to="cities"/>}/>
              <Route path="cities" element={<CityList/>}/>
              <Route path="cities/:id" element={<City />}/>
              <Route path="countries" element={<CountryList />}/>
              <Route path="Form" element={<Form/>}/>
            </Route>
            <Route path="/login" element={<Login/>}/>
            <Route path="*" element={<PageNotFound/>}/>
          </Routes>
        </Suspense>
        </BrowserRouter>
      </CitiesProvider>
    </AuthProvider>
    </>
  )
}
export default App;