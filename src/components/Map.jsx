import { useSearchParams,useNavigate } from 'react-router-dom'
import { MapContainer,Marker,TileLayer,Popup, useMap, useMapEvents } from 'react-leaflet';
import styles from './Map.module.css'
import { useCities } from '../Context/CitiesContext';
import { useEffect, useState } from 'react';
import Button from './Button';
import { useGeolocation } from '../hooks/useGeoLocation';

export default function Map() {
  const [mapPosition,setMapPosition]=useState([18.9582,72.8321]);
  const [position]=useSearchParams();
  const lat=position.get('lat');
  const lng=position.get('lng');
  const navigate=useNavigate()

  useEffect(()=>{
    if(lat && lng)setMapPosition([lat,lng]);
  },[lat,lng]);

  
  const { getPosition,position:geoLocationPosition }=useGeolocation();

  useEffect(()=>{
    if(geoLocationPosition){
      console.log(geoLocationPosition);
      setMapPosition([geoLocationPosition.lat,geoLocationPosition.lng]);
      navigate(`form?lat=${geoLocationPosition.lat}&lng=${geoLocationPosition.lng}`)
    }
  },[geoLocationPosition])

  const {cities}=useCities();
  return (
    <div className={styles.mapContainer}>
      {!geoLocationPosition && <Button type="position" handleEvents={()=>{
        getPosition()}
        }>Use my Position</Button>}
      <MapContainer center={mapPosition} zoom={6} scrollWheelZoom={true} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map(city=>
          <Marker position={[city.position.lat,city.position.lng]} key={city.id} >  
          {/* <Marker position={mapPosition} key={city.id} >   */}
            <Popup>
              {`${city.emoji} ${city.cityName}`}
            </Popup>
          </Marker> 
        )}
        <ChangeCenter position={mapPosition}/>
        <DetectClick/>
      </MapContainer>
    </div>
  )
}
function ChangeCenter({position}){
  let map=useMap();
  map.setView(position);
  return  null
}

function DetectClick(){
  const navigate=useNavigate()
  useMapEvents({
    click:(e)=>{
      console.log(e);
      navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    }
  })
}