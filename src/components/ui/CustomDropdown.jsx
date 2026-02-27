import { useState, useRef, useEffect, useCallback, memo } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import './CustomDropdown.css';

const CustomDropdown = memo(function CustomDropdown({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  icon: Icon,
  width,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectedLabel = options.find(o =>
    typeof o === 'string' ? o === value : o.value === value
  );
  const displayLabel = selectedLabel
    ? typeof selectedLabel === 'string'
      ? selectedLabel
      : selectedLabel.label
    : placeholder;

  const handleSelect = useCallback(
    (optValue) => {
      onChange(optValue);
      setOpen(false);
    },
    [onChange]
  );

  return (
    <div className="custom-dropdown" ref={ref} style={width ? { width } : undefined}>
      <button
        className={`custom-dropdown__trigger ${open ? 'custom-dropdown__trigger--open' : ''}`}
        onClick={() => setOpen(!open)}
        type="button"
      >
        {Icon && <Icon size={15} className="custom-dropdown__icon" />}
        <span className="custom-dropdown__label">{displayLabel}</span>
        <ChevronDown
          size={14}
          className={`custom-dropdown__chevron ${open ? 'custom-dropdown__chevron--open' : ''}`}
        />
      </button>

      {open && (
        <div className="custom-dropdown__menu">
          {options.map((opt, i) => {
            const optValue = typeof opt === 'string' ? opt : opt.value;
            const optLabel = typeof opt === 'string' ? opt : opt.label;
            const isSelected = optValue === value;
            return (
              <button
                key={i}
                className={`custom-dropdown__option ${isSelected ? 'custom-dropdown__option--selected' : ''}`}
                onClick={() => handleSelect(optValue)}
              >
                <span>{optLabel}</span>
                {isSelected && <Check size={14} className="custom-dropdown__check" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});

export default CustomDropdown;
