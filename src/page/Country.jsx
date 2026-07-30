import { Link, useParams } from "react-router-dom";
import useFetchData from "../hooks/useFetchData";
import ShowMessage from "../component/ShowMessage";

export const Country = () => {
  const { country } = useParams();
  const { result, isError, isLoading } = useFetchData(country);

  return (
    <>
      {isError && <ShowMessage message={"Something wont Error!"} />}
      {isLoading && <ShowMessage message={"Loading..."} />}
      <Link
        to=".."
        className="mb-16 flex h-10 w-10 items-center justify-center rounded-md bg-white p-3 shadow md:mb-20"
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 19 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="call-made">
            <path
              id="Shape"
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M5.89267 3.53553L7.07118 4.71405L3.18209 8.60313L18.0313 8.60313L18.0313 10.253L3.18209 10.253L7.07118 14.1421L5.89267 15.3206L0.000111646 9.42809L5.89267 3.53553Z"
              fill="#111827"
            />
          </g>
        </svg>
      </Link>
      <div className="grid justify-items-center gap-20 lg:mt-20 lg:grid-cols-[560px_598px]">
        {result.name != null && (
          <>
            <div>
              <img
                className="rounded-lg shadow"
                src={result?.flags.svg}
                alt={`picture by. ${result?.name}`}
              />
            </div>
            <div className="justify-self-start pl-5 lg:pl-0">
              <h1 className="mb-3 text-3xl font-bold lg:mb-15">
                {result?.name}
              </h1>
              <div className="flex flex-col gap-10 pl-2 lg:flex-row lg:gap-40">
                <div className="flex flex-col gap-5">
                  <p>
                    <sapn className="font-semibold">Native Name: </sapn>
                    {result?.nativeName}
                  </p>
                  <p>
                    <sapn className="font-semibold">Population: </sapn>
                    {result?.population}
                  </p>
                  <p>
                    <sapn className="font-semibold">Region: </sapn>
                    {result?.region}
                  </p>
                  <p>
                    <sapn className="font-semibold">Sub Region: </sapn>
                    {result?.subregion}
                  </p>
                  <p>
                    <sapn className="font-semibold">Capital: </sapn>
                    {result?.capital}
                  </p>
                </div>

                <div className="pb-5 lg:pb-0">
                  <p>
                    <sapn className="font-semibold">Top Level Domain: </sapn>
                    {result?.topLevelDomain}
                  </p>
                  <p>
                    <sapn className="font-semibold">Currencies: </sapn>
                    {result?.currencies[0].name}
                  </p>
                  <p>
                    <sapn className="font-semibold">Languages: </sapn>
                    {result?.languages[0].name}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};
