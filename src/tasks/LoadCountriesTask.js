import papa from "papaparse";
import legendItems from "../entities/LegendItems";
import dataCountries from "../data/countries.json";
const{ features } = dataCountries

class LoadCountryTask {
  constructor(metric = "Confirmed") {
    this.metric = metric;
  }
  covidUrl =
    "https://raw.githubusercontent.com/CSSEGISandData/COVID-19/web-data/data/cases_country.csv";


   setState = null;

  load = (setState) => {
    this.setState = setState;

    papa.parse(this.covidUrl, {
      download: true,
      header: true,
      delimiter: true,
      complete: (result) => this.#processCovidData(result.data),
      error: (e) => {
        console.error("CSV load error:", e);
        this.setState([]); 
      },
    });
  };

    #processCovidData = (covidRows) => {
    for (let i = 0; i < features.length; i++) {
      const country = features[i];

      const iso3 = country.properties["ISO3166-1-Alpha-3"]

      const row = iso3 ? covidRows.find((r) => r.ISO3 === iso3) : null;

      const confirmed = row ? Number(row[this.metric]) || 0 : 0;
      country.properties.confirmed = confirmed;
      country.properties.confirmedText = this.#formatNumberWithCommas(confirmed);


      this.#setCountryColor(country, confirmed);
    }
    this.setState({ type: "FeatureCollection", features });
  }

    #setCountryColor = (country, val) => {
    const legendItem = legendItems.find((item) => item.isFor(val));
    if (legendItem) country.properties.color = legendItem.color;
  };

  #formatNumberWithCommas = (n) =>
    n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default LoadCountryTask;