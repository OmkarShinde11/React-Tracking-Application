import { Link } from 'react-router-dom';
import Styles from './CityItem.module.css';
import { useCities } from '../Context/CitiesContext';
export default function CityItem({city}) {
    const {cityName, emoji, date ,id, position}=city;
    const {currentCity,deleteCity}=useCities();
    console.log(currentCity);

    function handleRemove(e,id){
      e.preventDefault();
      deleteCity(id);
    }
  return (
    <li>
        <Link to={`${id}?lat=${position.lat}&lng=${position.lng}`} className={`${Styles.cityItem} ${id===currentCity.id ? Styles["cityItem--active"] : ""}`} >
            <span className={Styles.emoji}>{emoji}</span>
            <span className={Styles.name}>{cityName}</span>
            <time className={Styles.date}>{date}</time>
            <button className={Styles.deleteBtn} onClick={(e)=>handleRemove(e,id)}>&times;</button>
        </Link>
    </li>
  )
}
