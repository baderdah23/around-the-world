import CountryCard from "./CountryCard";
import { EmptySearch } from "./EmptySearch";

export const CountryList = ({ data }) => {
  return (
    <div className="mt-8 grid grid-cols-1 justify-items-center gap-x-[60px] gap-y-12 last:pb-12 md:mt-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-[65px]">
      {data && data.length ? (
        data.map((country, index) => {
          return (
            <CountryCard
              key={index}
              img={country.flags.svg}
              Country={country.name}
              population={country.population}
              region={country.region}
              capital={country.capital}
            />
          );
        })
      ) : (
        <EmptySearch />
      )}
    </div>
  );
};
