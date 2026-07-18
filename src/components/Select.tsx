import styles from './Select.module.css';

interface SelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
  onChange?: (value: string) => void;
}

function Select({
  label,
  value,
  options,
  required = false,
  placeholder,
  onChange,
}: SelectProps) {
  const selectId = `select-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={selectId}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      <select
        id={selectId}
        className={styles.select}
        value={value}
        required={required}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
