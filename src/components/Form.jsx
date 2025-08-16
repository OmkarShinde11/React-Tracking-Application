// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useEffect, useState } from "react";

import styles from "./Form.module.css";
import Button from "./Button";
import ButtonBack from "./ButtonBack";
import Message from './Message';
import { useNavigate, useSearchParams } from "react-router-dom";
import Spinner from "./Spinner";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCities } from "../Context/CitiesContext";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

function Form() {
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [emoji,setEmoji]=useState("");
  const [error ,setError]=useState("");
  const [isGeoLoading,setLoading]=useState(false);

  const { addCity,isLoading }=useCities();
  const navigate=useNavigate();

  const [params]=useSearchParams();
  let lat=params.get('lat');
  let lng=params.get('lng');

  useEffect(()=>{
    if(lat && lng){
      fetchCitiesFromCoOrdinate(lat,lng);
    }
    return ()=>{
      setError("");
    }
  },[lat,lng])

  async function fetchCitiesFromCoOrdinate(lat,lng){
    try{
      setLoading(true);
      const res=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`);
      const cityData=await res.json();
      console.log(cityData);
      if(!cityData.countryCode) throw new Error('That dosent be a city. Click somewhere else');
      setCityName(cityData.city || cityData.locality || "");
      setCountry(cityData.countryName);
      setEmoji(convertToEmoji(cityData.countryCode));
    }catch(err){
      console.log(err);
      setError(err.message);
    }finally{
      setLoading(false);
    }
  }

  async function handleSubmit(e){
    e.preventDefault();
    const data={
      cityName,
      country,
      emoji,
      date,
      notes,
      position:{lat,lng}
    };
    console.log(data);
    await addCity(data);
    navigate('/app');
  }

  if(isGeoLoading) return <Spinner/>

  if(error) return (
    <Message message={error}/>
  )

  return (
    <form className={`${styles.form} ${isLoading ? styles.loading : ""}`} onSubmit={(e)=>handleSubmit(e)}>
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />
        <span className={styles.flag}>{emoji}</span>
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        {/* <input
          id="date"
          onChange={(e) => setDate(e.target.value)}
          value={date}
        /> */}
        <DatePicker selected={date} onChange={(date) => setDate(date)} />;
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        {/* <button>Add</button> */}
        <Button type="primary">Add</Button>
        {/* <button>&larr; Back</button> */}
        <ButtonBack />
      </div>
    </form>
  );
}

export default Form;
