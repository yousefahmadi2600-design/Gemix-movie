import type { StylesConfig } from "react-select";
import Select from "react-select";
type Props<T> = {
  defaultValue: T;
  handleChangeOption: (option: T) => void;
  options: T[];
  customStyles: StylesConfig<T, false>;
};
const BaseSelect = <T,>({
  defaultValue,
  handleChangeOption,
  options,
  customStyles,
}: Props<T>) => {
  return (
    <Select<T, false>
      value={defaultValue}
      onChange={(option) => {
        if (option) handleChangeOption(option);
      }}
      options={options}
      styles={customStyles}
    />
  );
};

export default BaseSelect;
