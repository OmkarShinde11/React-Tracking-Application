import styles from './CountryList.module.css';
import CountryItem from './CountryItem';
import { useCities } from '../Context/CitiesContext';
export default function CountryList() {
    const { cities }=useCities();
    let countries=[];
    function filteredCountry(){
        let set=new Set();
        cities.forEach(element => {
            set.add(element.country);
        });
        let uniqueArray=Array.from(set.values());
        countries=cities.filter((city)=>{
            return uniqueArray.includes(city.country);
        });
        console.log(countries);
    }
    filteredCountry();
  return (
    <div className={styles.countryList}>
        {countries.map((data)=><CountryItem country={data} key={data.id}/>)}
    </div>
  )
}
