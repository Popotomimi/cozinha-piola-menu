import styles from './Input.module.css';

interface InputProps {
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  type?: string;
  onChange?: (value: string) => void;
}

function Input({
  label,
  value,
  placeholder,
  required = false,
  type = 'text',
  onChange,
}: InputProps) {
  const inputId = `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      <input
        id={inputId}
        type={type}
        className={styles.input}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}

export default Input;
