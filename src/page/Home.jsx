import { CountryList, SearchInput } from "../component";
import RegionMenu from "../component/RegionMenu";
import ShowMessage from "../component/ShowMessage";
import useFetchData from "../hooks/useFetchData";

export const Home = () => {
  const { result, filterCountries, setFilterCountries, isLoading, isError } =
    useFetchData();

  return (
    <>
      {isError && <ShowMessage message={"Something wont Error!"} />}
      {isLoading && <ShowMessage message={"Loading..."} />}
      {!isError && !isLoading ? (
        <>
          <div className="flex flex-col justify-between gap-10 md:h-14 md:flex-row md:gap-0">
            <SearchInput
              result={result}
              setFilterCountries={setFilterCountries}
            />
            <RegionMenu
              result={result}
              setFilterCountries={setFilterCountries}
            />
          </div>

          <CountryList data={filterCountries} />
        </>
      ) : undefined}
    </>
  );
};
