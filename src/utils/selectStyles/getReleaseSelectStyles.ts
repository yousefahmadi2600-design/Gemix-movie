import type { StylesConfig } from "react-select";

export const getReleaseSelectStyles = <T>(): StylesConfig<T, false> => {
  return {
    control: (base) => ({
      ...base,
      borderRadius: 12,
      borderColor: "transparent",
      ":hover": { borderColor: "transparent", cursor: "pointer" },
      boxShadow: "none",
      height:44
    }),
    menu: (base) => ({
      ...base,
      padding: 2,
      borderRadius: 8,
    }),
    option: (base, { isSelected, isFocused }) => ({
      ...base,
      backgroundColor: isSelected
        ? "#6f0000"
        : isFocused
          ? "#6f00009c"
          : "transparent",
      borderRadius: 8,
      color: isSelected || isFocused ? "#fff3e1" : "black",
      ":hover": {
        backgroundColor: isSelected ? "#6f0000" : "#6f00009c",
        cursor: "pointer",
      },
    }),
  };
};
