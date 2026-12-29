import { useEffect, useRef, useState } from "react";
import ReactSelect, { components } from "react-select";

const MultiSelectOption = (optionProps) => {
  const { isAllSelected, hasPartialSelection } = optionProps.selectProps;
  const checkboxRef = useRef(null);

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate =
        optionProps.value === "*" && !isAllSelected && hasPartialSelection;
    }
  }, [optionProps.value, isAllSelected, hasPartialSelection]);

  return (
    <components.Option {...optionProps}>
      <input
        ref={checkboxRef}
        type="checkbox"
        checked={optionProps.isSelected || isAllSelected}
        onChange={() => {}}
      />
      <label style={{ marginLeft: 5 }}>{optionProps.label}</label>
    </components.Option>
  );
};

const MultiSelectInput = (inputProps) => {
  const { selectInput = "", menuIsOpen } = inputProps.selectProps;

  if (selectInput.length === 0) {
    return (
      <components.Input autoFocus={menuIsOpen} {...inputProps}>
        {inputProps.children}
      </components.Input>
    );
  }

  return (
    <div style={{ border: "1px dotted gray" }}>
      <components.Input autoFocus={menuIsOpen} {...inputProps}>
        {inputProps.children}
      </components.Input>
    </div>
  );
};

const customStyles = {
  multiValueLabel: (def) => ({
    ...def,
    backgroundColor: "lightgray",
  }),
  multiValueRemove: (def) => ({
    ...def,
    backgroundColor: "lightgray",
  }),
  valueContainer: (base) => ({
    ...base,
    maxHeight: "65px",
    overflow: "auto",
  }),
  menu: (def) => ({ ...def, zIndex: 9999 }),
};

/**
 * Multi-select wrapper around `react-select` supporting optional filtered "Select All"
 * behavior with indeterminate checkbox feedback.
 */
const MultiSelect = ({
  placeholder = "-- Select --",
  className = "nack-react-select",
  classNamePrefix = "nack-rs",
  options = [],
  value = [],
  ...props
}) => {
  const [selectInput, setSelectInput] = useState("");

  const filterOptions = (opts, input) =>
    (opts ?? []).filter(({ label }) =>
      label.toLowerCase().includes(input.toLowerCase())
    );

  const comparator = (v1, v2) => (v1.value ?? 0) - (v2.value ?? 0);

  const filteredOptions = filterOptions(options, selectInput);
  const filteredSelectedOptions = filterOptions(value, selectInput);

  const isAllSelected =
    filteredOptions.length > 0 &&
    JSON.stringify(filteredSelectedOptions) === JSON.stringify(filteredOptions);

  const selectAllLabel =
    filteredSelectedOptions.length > 0
      ? filteredSelectedOptions.length === filteredOptions.length
        ? `All (${filteredOptions.length}) selected`
        : `${filteredSelectedOptions.length} / ${filteredOptions.length} selected`
      : "Select all";

  const allOption = { value: "*", label: selectAllLabel };

  const customFilterOption = ({ value: optVal, label }, input) =>
    (optVal !== "*" && label.toLowerCase().includes(input.toLowerCase())) ||
    (optVal === "*" && filteredOptions.length > 0);

  const onInputChange = (inputValue, event) => {
    if (event.action === "input-change") setSelectInput(inputValue);
    else if (event.action === "menu-close" && selectInput !== "") {
      setSelectInput("");
    }
  };

  const onKeyDown = (e) => {
    if ((e.key === " " || e.key === "Enter") && !selectInput) {
      e.preventDefault();
    }
  };

  const handleChange = (selected = []) => {
    const safeSelected = selected ?? [];
    const safeValue = value ?? [];

    // Selecting "*" adds all currently filtered options while preserving prior out-of-filter selections
    if (
      safeSelected.length > 0 &&
      !isAllSelected &&
      (safeSelected[safeSelected.length - 1].value === allOption.value ||
        JSON.stringify(filteredOptions) ===
          JSON.stringify([...safeSelected].sort(comparator)))
    ) {
      return props.onChange([
        ...safeValue,
        ...options.filter(
          ({ label }) =>
            label.toLowerCase().includes(selectInput.toLowerCase()) &&
            safeValue.filter((opt) => opt.label === label).length === 0
        ),
      ].sort(comparator));
    }

    if (
      safeSelected.length > 0 &&
      safeSelected[safeSelected.length - 1].value !== allOption.value &&
      JSON.stringify([...safeSelected].sort(comparator)) !==
        JSON.stringify(filteredOptions)
    ) {
      return props.onChange(safeSelected);
    }

    return props.onChange(
      safeValue.filter(
        ({ label }) => !label.toLowerCase().includes(selectInput.toLowerCase())
      )
    );
  };

  if (props.isSelectAll && options.length !== 0) {
    return (
      <ReactSelect
        {...props}
        value={value}
        inputValue={selectInput}
        selectInput={selectInput}
        isAllSelected={isAllSelected}
        hasPartialSelection={filteredSelectedOptions.length > 0}
        onInputChange={onInputChange}
        onKeyDown={onKeyDown}
        options={[allOption, ...options]}
        onChange={handleChange}
        components={{
          Option: MultiSelectOption,
          Input: MultiSelectInput,
          ...props.components,
        }}
        filterOption={customFilterOption}
        menuPlacement={props.menuPlacement ?? "auto"}
        styles={customStyles}
        isMulti
        closeMenuOnSelect={false}
        tabSelectsValue={false}
        backspaceRemovesValue={false}
        hideSelectedOptions={false}
        blurInputOnSelect={false}
        placeholder={placeholder}
        className={className}
        classNamePrefix={classNamePrefix}
      />
    );
  }

  return (
    <ReactSelect
      {...props}
      options={options}
      value={value}
      inputValue={selectInput}
      selectInput={selectInput}
      onInputChange={onInputChange}
      filterOption={customFilterOption}
      components={{
        Input: MultiSelectInput,
        ...props.components,
      }}
      menuPlacement={props.menuPlacement ?? "auto"}
      onKeyDown={onKeyDown}
      tabSelectsValue={false}
      hideSelectedOptions={true}
      backspaceRemovesValue={false}
      blurInputOnSelect={true}
      placeholder={placeholder}
      className={className}
      classNamePrefix={classNamePrefix}
    />
  );
};

export default MultiSelect;
