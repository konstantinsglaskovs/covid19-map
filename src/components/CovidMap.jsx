import { MapContainer, GeoJSON} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./CovidMap.css";
const METRIC_TEXT = {
  Cases: "confirmedText",
  Deaths: "deathsText",
};
const CovidMap = ({ countries, metric= "Cases" }) => {

  const style = (feature) => ({
    weight: 1,
    color: "#555",
    fillColor: feature?.properties?.color ?? "#eee",
    fillOpacity: 1,
  });
  
  const onEachCountry = (country, layer) => {
    const p = country.properties || {};
    const name =
      p.displayName || p.ADMIN || p.name || p.NAME || p.NAME_LONG || "Unknown";

    const setPopup = () => {
      const field = METRIC_TEXT[metric] || METRIC_TEXT.Cases;
      const text =
        p.confirmedText ??
        "0";
       layer.setPopupContent(`${name} ${text}`);
      layer.bindPopup(`${name} ${text}`);
    };

    setPopup();
    layer.on("popupopen", setPopup);

    layer.on({
      mouseover: () => layer.setStyle({ ...style(country), weight: 3 }),
      mouseout: () => layer.setStyle(style(country)),
    });
  };

  return (
    <MapContainer style={{ height: "92vh" }} zoom={2} center={[20, 60]}>
      <GeoJSON key={metric} data={countries} style={style} onEachFeature={onEachCountry} />
    </MapContainer>
  );
};

export default CovidMap;
