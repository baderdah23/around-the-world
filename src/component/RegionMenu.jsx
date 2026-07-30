import Select from "react-select";

const RegionMenu = ({ result, setFilterCountries }) => {
  const options = [
    { value: "All Region", label: "All Region" },
    { value: "Africa", label: "Africa" },
    { value: "Americas", label: "Americas" },
    { value: "Asia", label: "Asia" },
    { value: "Europe", label: "Europe" },
    { value: "Oceania", label: "Oceania" },
  ];

  const onChangeHandler = (e) => {
    const filterCountries =
      e.value === "All Region"
        ? result
        : result.filter((country) => country.region === e.value);
    setFilterCountries(filterCountries);
    console.log(filterCountries);
  };
  return (
    <Select
      placeholder="Filtter By Region"
      defaultValue={options[0]}
      options={options}
      onChange={onChangeHandler}
      classNames={{
        control: () => "w-50 h-14 !border-none shadow px-2 dark:!bg-gray-800 ",
        singleValue: () => "dark:!text-white",
        menu: () =>
          "!w-50 !border-none !text-black dark:!bg-gray-800 dark:!text-white",
        placeholder: () => "!text-black dark:!text-white",
        dropdownIndicator: () => "!text-black dark:!text-white ",
        indicatorSeparator: () => "hidden",
      }}
    />
  );
};

export default RegionMenu;
