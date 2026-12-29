/**
 * Unified form field renderer for React Hook Form.
 * Renders the correct input based on `field.type`
 * and applies validation, errors, and formatting automatically.
 */
import { useState } from "react";
import dynamic from "next/dynamic";
import { Controller } from "react-hook-form";
import { Form, InputGroup, Button } from "react-bootstrap";
import Select from "react-select";
import MultiSelect from "../MultiSelect";
import { formatPhone } from "../../utils/formatters";

const Flatpickr = dynamic(() => import("react-flatpickr"), { ssr: false });
const CustomEditor = dynamic(() => import("../CustomEditor"), { ssr: false });

function FieldFeedback({ error }) {
  if (!error) return null;
  return (
    <Form.Control.Feedback type="invalid" className="d-block">
      {error.message}
    </Form.Control.Feedback>
  );
}

function FieldLabel({ htmlFor, label, isRequired }) {
  return (
    <Form.Label htmlFor={htmlFor}>
      {label}
      {isRequired && <span className="text-danger">*</span>}
    </Form.Label>
  );
}

export default function FormField({
  field = {},
  control,
  register = () => ({}),
  errors = {},
  touchedFields = {},
}) {
  const [showPassword, setShowPassword] = useState(false);

  // REQUIRED SAFETY CHECK
  if (!field?.name && !["date_number_pair", "readonly"].includes(field.type)) {
    console.warn("FormField missing name:", field);
    return null;
  }

  const {
    type,
    name,
    nameDate,
    nameNumber,
    label,
    options = [],
    placeholder,
    rules = {},
    inline,
    col,
    disabled,
    readOnly,
    readonly,
    numberProps = {},
    suffix,
    prefix,
    value,
    required,
    min,
    max,
    maxLength,
    minLength,
    step,
    multiple,
    accept,
  } = field;

  const isReadonly = Boolean(readonly || readOnly);
  const isRequired = Boolean(rules?.required || required);

  const colClass =
    typeof col === "object"
      ? Object.entries(col)
          .map(([bp, size]) => `col-${bp}-${size}`)
          .join(" ")
      : `col-${col || 12}`;

  const error = errors?.[name];
  const touched = touchedFields?.[name];

  const baseProps = {
    isInvalid: !!error,
    isValid: touched && !error,
  };

  // CHECKBOX (Single)
  if (type === "checkbox") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <Form.Check
          label={
            <>
              {label} {rules?.required && <span className="text-danger">*</span>}
            </>
          }
          type="checkbox"
          disabled={disabled}
          readOnly={isReadonly}
          {...register(name, rules)}
          {...baseProps}
          onClick={(e) => isReadonly && e.preventDefault()}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // CHECKBOX GROUP
  if (type === "checkbox_group") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => {
            const selected = rhfField.value || [];

            const toggleValue = (val) => {
              if (isReadonly) return;
              const exists = selected.includes(val);
              const updated = exists
                ? selected.filter((v) => v !== val)
                : [...selected, val];
              rhfField.onChange(updated);
            };

            return options.map(({ label: optLabel, value: optValue }) => (
              <Form.Check
                key={optValue}
                type="checkbox"
                label={optLabel}
                inline={inline}
                disabled={disabled}
                checked={selected.includes(optValue)}
                onChange={() => toggleValue(optValue)}
              />
            ));
          }}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // RADIO GROUP
  if (type === "radio") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <div>
          {options.map((opt) => (
            <Form.Check
              inline
              type="radio"
              key={opt.value}
              label={opt.label}
              value={opt.value}
              disabled={disabled}
              onClick={(e) => isReadonly && e.preventDefault()}
              {...register(name, rules)}
              {...baseProps}
            />
          ))}
        </div>
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // BASIC SELECT
  if (type === "select" || type === "select_basic") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Form.Select
          id={name}
          disabled={disabled}
          {...register(name, rules)}
          {...baseProps}
        >
          {type === "select_basic" && <option value="">-- Select --</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Form.Select>
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // MULTISELECT
  if (type === "multiselect") {
    return (
      <Form.Group className={`${colClass} mb-3`} data-field={name}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => {
            const rawVal = rhfField.value;
            const selectedIds = Array.isArray(rawVal)
              ? rawVal
              : rawVal
                ? [rawVal]
                : [];

            return (
              <MultiSelect
                id={name}
                options={options}
                isDisabled={disabled}
                isSelectAll
                value={options.filter((o) => selectedIds.includes(o.value))}
                onChange={(val) => {
                  const ids = val.map((v) => v.value);
                  if (!isReadonly) {
                    rhfField.onChange(ids.length ? ids : []);
                  }
                }}
                placeholder={placeholder || "-- Select --"}
                className={`nack-reacte-slect ${error ? "is-invalid" : ""}`}
              />
            );
          }}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // REACT SELECT
  if (type === "react_select") {
    return (
      <Form.Group className={`${colClass} mb-3`} data-field={name}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => (
            <Select
              value={options.find((opt) => opt.value === rhfField.value) || null}
              options={options}
              placeholder={placeholder || "Select"}
              isDisabled={disabled}
              onChange={(opt) => !isReadonly && rhfField.onChange(opt?.value ?? null)}
              className={`nack-reacte-slect ${error ? "is-invalid" : ""}`}
              classNamePrefix="nack-rs"
            />
          )}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // DATE PICKER
  if (type === "date") {
    return (
      <Form.Group className={`${colClass} mb-3`} data-field={name}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => (
            <InputGroup>
              <Flatpickr
                value={rhfField.value ? new Date(rhfField.value) : null}
                onChange={([date]) => {
                  if (!date) return rhfField.onChange(null);
                  const d = new Date(date);
                  rhfField.onChange(
                    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
                  );
                }}
                disabled={disabled}
                placeholder={placeholder}
                options={{
                  dateFormat: "d-m-Y",
                  disableMobile: true,
                  clickOpens: !isReadonly,
                }}
                className={`form-control ${error ? "is-invalid" : ""}`}
              />
              <InputGroup.Text>
                <i className="ri-calendar-line" aria-hidden="true"></i>
              </InputGroup.Text>
            </InputGroup>
          )}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // DATE + NUMBER PAIR
  if (type === "date_number_pair") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <InputGroup>
          <Controller
            name={nameDate}
            control={control}
            rules={rules}
            render={({ field: rhfField }) => (
              <Flatpickr
                value={rhfField.value ? new Date(rhfField.value) : null}
                onChange={([date]) => {
                  if (!date) return rhfField.onChange(null);
                  const d = new Date(date);
                  rhfField.onChange(
                    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
                  );
                }}
                disabled={disabled}
                options={{
                  dateFormat: "d-m-Y",
                  disableMobile: true,
                  clickOpens: !isReadonly,
                }}
                className={`form-control ${errors?.[nameDate] ? "is-invalid" : ""}`}
                placeholder="Select date"
              />
            )}
          />

          <InputGroup.Text>
            <i className="ri-calendar-line" aria-hidden="true"></i>
          </InputGroup.Text>

          <Controller
            name={nameNumber}
            control={control}
            rules={rules}
            render={({ field: rhfField }) => (
              <Form.Control
                {...rhfField}
                type="number"
                disabled={disabled}
                readOnly={isReadonly}
                {...numberProps}
                className={`text-end ${errors?.[nameNumber] ? "is-invalid" : ""}`}
                style={{ maxWidth: "100px" }}
                data-field={nameNumber}
              />
            )}
          />

          <InputGroup.Text>{suffix}</InputGroup.Text>
        </InputGroup>

        {errors?.[nameDate] && (
          <div className="text-danger">{errors[nameDate]?.message}</div>
        )}
        {errors?.[nameNumber] && (
          <div className="text-danger">{errors[nameNumber]?.message}</div>
        )}
      </Form.Group>
    );
  }

  // READONLY DISPLAY
  if (type === "readonly") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <InputGroup>
          {prefix && <InputGroup.Text>{prefix}</InputGroup.Text>}
          <Form.Control value={value ?? ""} readOnly />
        </InputGroup>
      </Form.Group>
    );
  }

  // PHONE
  if (type === "phone") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => (
            <Form.Control
              {...rhfField}
              id={name}
              placeholder={placeholder || "999-999-9999"}
              disabled={disabled}
              readOnly={isReadonly}
              maxLength={15}
              onChange={(e) => {
                if (!isReadonly) {
                  const raw = e.target.value.replace(/\D/g, "");
                  const formatted = formatPhone(raw);
                  rhfField.onChange(formatted);
                }
              }}
              value={rhfField.value || ""}
              {...baseProps}
            />
          )}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // RICH TEXT EDITOR
  if (type === "editor" || type === "ckeditor") {
    return (
      <Form.Group className={`${colClass} mb-3`} data-field={name}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => (
            <CustomEditor
              value={rhfField.value || ""}
              onChange={(val) => {
                if (!isReadonly) rhfField.onChange(val);
              }}
              readOnly={isReadonly}
            />
          )}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // FILE INPUT
  if (type === "file") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field: rhfField }) => (
            <Form.Control
              id={name}
              type="file"
              disabled={disabled}
              readOnly={isReadonly}
              multiple={Boolean(multiple)}
              accept={accept}
              onChange={(e) => {
                if (!isReadonly) {
                  const fileList = e.target.files;
                  rhfField.onChange(multiple ? Array.from(fileList) : fileList[0]);
                }
              }}
              {...baseProps}
            />
          )}
        />
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // PASSWORD INPUT
  if (type === "password") {
    return (
      <Form.Group className={`${colClass} mb-3`}>
        <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
        <InputGroup>
          {prefix && <InputGroup.Text>{prefix}</InputGroup.Text>}
          <Form.Control
            {...register(name, rules)}
            id={name}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={isReadonly}
            type={showPassword ? "text" : "password"}
            {...(min !== undefined ? { min } : {})}
            {...(max !== undefined ? { max } : {})}
            {...(maxLength !== undefined ? { maxLength } : {})}
            {...(minLength !== undefined ? { minLength } : {})}
            {...baseProps}
          />
          <Button
            type="button"
            variant="outline-secondary"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <i
              className={showPassword ? "ri-eye-off-fill" : "ri-eye-fill"}
              aria-hidden="true"
            />
          </Button>
          {suffix && <InputGroup.Text>{suffix}</InputGroup.Text>}
        </InputGroup>
        <FieldFeedback error={error} />
      </Form.Group>
    );
  }

  // DEFAULT INPUT (text, textarea, number...)
  return (
    <Form.Group className={`${colClass} mb-3`}>
      <FieldLabel htmlFor={name || nameDate} label={label} isRequired={isRequired} />
      <InputGroup>
        {prefix && <InputGroup.Text>{prefix}</InputGroup.Text>}
        <Form.Control
          {...register(name, rules)}
          id={name}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={isReadonly}
          type={type === "textarea" ? undefined : type}
          as={type === "textarea" ? "textarea" : "input"}
          rows={type === "textarea" ? 3 : undefined}
          {...(min !== undefined ? { min } : {})}
          {...(max !== undefined ? { max } : {})}
          {...(step !== undefined ? { step } : {})}
          {...(maxLength !== undefined ? { maxLength } : {})}
          {...(minLength !== undefined ? { minLength } : {})}
          {...baseProps}
        />
      </InputGroup>
      <FieldFeedback error={error} />
    </Form.Group>
  );
}
