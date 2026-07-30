import { useEffect, useState } from "react";

const useFetchData = (country) => {
  const [result, setResult] = useState([]);
  const [filterCountries, setFilterCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const fetchDataFromApi = () => {
    let url = "https://countries.dev/countries";
    setIsLoading(true);
    if (country) url = `https://countries.dev/name/${country}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (country) setResult(data[0]);
        else {
          setResult(data);
          setFilterCountries(data);
          localStorage.setItem("countries", JSON.stringify(data));
        }
      })
      .catch(() => setIsError(true))
      .finally(setIsLoading(false));
  };

  const fetchDataFromLocalStorge = () => {
    const data = JSON.parse(localStorage.getItem("countries"));

    if (data) {
      setResult(data);
      setFilterCountries(data);
    } else {
      fetchDataFromApi();
    }
  };

  useEffect(() => {
    if (country) {
      fetchDataFromApi();
    } else {
      fetchDataFromLocalStorge();
    }
  }, []);

  return {
    result,
    filterCountries,
    setFilterCountries,
    isLoading,
    isError,
  };
};

export default useFetchData;
