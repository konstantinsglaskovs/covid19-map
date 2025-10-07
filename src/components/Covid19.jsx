import React, { useState, useEffect } from "react";
import MetricSelector from "./MetricSelector";
import Loading from "./Loading";
import CovidMap from "./CovidMap";
import LoadCountriesTask from "../tasks/LoadCountriesTask";
import Legend from "./Legend";
import legendItems from "../entities/LegendItems";

const Covid19 = () => {
  const [countries, setCountries] = useState([]);
  const [metric, setMetric] = useState("Confirmed");
  const legendItemsReverse = [...legendItems].reverse();

  const load = () => {
    console.log("load");
    const loadCountriesTask = new LoadCountriesTask();
    loadCountriesTask.load((countries) => setCountries(countries));
  };

  useEffect(() => {
    const task = new LoadCountriesTask(metric);
    task.load(setCountries);
  }, [metric]);

  return (
    <div>

      {countries.length === 0 ? (
        <Loading />
      ) : (
        <div>
          <MetricSelector value={metric} onChange={setMetric}/>
          <CovidMap countries={countries} metric={metric} />
          <Legend legendItems={legendItemsReverse} />
        </div>
      )}
    </div>
  );
};
export default Covid19;