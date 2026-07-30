import { Link } from "react-router-dom";

const CountryCard = (props) => {
  return (
    <Link to={props.Country} className="block w-fit">
      <div className="flex h-full flex-col gap-2 rounded-lg bg-gray-50 p-3 pb-7 shadow-md lg:w-[264px] dark:bg-gray-800">
        <div className="self-center">
          <img
            className="h-[157px] w-[264px] rounded-lg"
            src={props.img}
            alt={`picture by ${props.Country}`}
            loading="lazy"
          />
        </div>
        <div className="p-3">
          <h1 className="mb-2 text-2xl font-bold">{props.Country}</h1>
          <div>
            <p>
              <span className="font-semibold">Population</span>:
              {parseInt(props.population).toLocaleString()}
            </p>
            <p>
              <span className="font-semibold">Region</span>: {props.region}
            </p>
            <p>
              <span className="font-semibold">Capital</span>: {props.capital}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
