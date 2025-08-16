import CityItem from './CityItem';
import Spinner from './Spinner';
import Styles from './CityList.module.css';
import { useCities } from '../Context/CitiesContext';
export default function CityList() {
    const { cities , isLoading}=useCities();
    if(isLoading) return <Spinner/>
    return (
     <ul className={Styles.cityList}>
      {cities.map((city)=><CityItem city={city} key={city.id}/>)}
     </ul>
    )
}
