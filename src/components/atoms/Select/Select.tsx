import './Select.css';

export interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps {
    id?: string;
    value: string;
    options: SelectOption[];
    onChange: (value: string) => void;
    className?: string;
}

const Select = ({ id, value, options, onChange, className = '' }: SelectProps) => {
    return (
        <select
            id={id}
            className={`select ${className}`.trim()}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default Select;
