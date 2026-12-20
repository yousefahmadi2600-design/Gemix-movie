import Select from "react-select";
type Props<T> = {
  options: T[];
  defaultValue: T;
  handleChangeOption: (value: T) => void;
};
const ReusableSelect = <T,>({
  options,
  defaultValue,
  handleChangeOption,
}: Props<T>) => {
  return (
    <Select
      options={options}
      value={defaultValue}
      onChange={(option) => {
        if (option) handleChangeOption(option);
      }}
      styles={{
        control: (baseStyles, { isFocused }) => ({
          ...baseStyles,
          border: "1px solid #6f0000",
          ":hover": {
            borderColor: isFocused ? "#6f00009c" : "#6f0000",
            cursor: "pointer",
          },
          backgroundColor: "#fff3e1",
          fontSize: 16,
          fontWeight: 500,
          boxShadow: "none",
          width: 150,
          borderRadius: 8,
        }),
        menu: (baseStyles) => ({
          ...baseStyles,
          border: "1px solid #6f0000",
          backgroundColor: "#fff3e1",
          zIndex: 20,
          padding: 2,
          borderRadius: 8,
        }),
        option: (baseStyles, { isSelected, isFocused }) => ({
          ...baseStyles,
          borderRadius: 8,
          backgroundColor: isSelected
            ? "#6f0000"
            : isFocused
              ? "#6f00009c"
              : "#fff3e1",
          color: isFocused ? "white" : isSelected ? "white" : "black",
          ":active": { backgroundColor: isFocused ? "#6f00009c" : "#fff3e1" },
          transition: "all 200ms ease",
          ":hover": { cursor: isFocused ? "pointer" : baseStyles.cursor },
        }),
      }}
    />
  );
};

export default ReusableSelect;
