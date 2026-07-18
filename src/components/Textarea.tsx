import styles from './Textarea.module.css';

interface TextareaProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

function Textarea({ label, value, placeholder, onChange }: TextareaProps) {
  const textareaId = `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={textareaId}>{label}</label>
      <textarea
        id={textareaId}
        className={styles.textarea}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        rows={3}
      />
    </div>
  );
}

export default Textarea;
