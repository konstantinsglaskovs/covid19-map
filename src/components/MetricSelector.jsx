const MetricSelector = ({ value = "Confirmed", onChange, className }) => {
  return (
    <div className={className} style={{ height:"3vh" }}>
      <label style={{paddingLeft: "2%"}}>
        Indicator:{" "}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="Confirmed">Cases</option>
          <option value="Deaths">Deaths</option>
        </select>
      </label>
    </div>
  );
};

export default MetricSelector;
