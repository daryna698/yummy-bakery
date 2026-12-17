import { useState } from 'react';
import type { Dessert, DessertOption } from '../../data/desserts';

interface DessertOptionPickerProps {
  dessert: Dessert;
  onAdd: (dessert: Dessert, option: DessertOption) => void;
  layout?: 'column' | 'row';
}

export function DessertOptionPicker({
  dessert,
  onAdd,
  layout = 'column',
}: DessertOptionPickerProps) {
  const [selectedOptionId, setSelectedOptionId] = useState(
    dessert.options[0].id
  );

  const currentOption =
    dessert.options.find((opt) => opt.id === selectedOptionId) ??
    dessert.options[0];

  const selectId = `option-${dessert.id}-${layout}`;

  return (
    <div className={layout === 'row' ? 'option-picker-row' : 'option-picker'}>
      <label htmlFor={selectId} className="option-label">
        <span>{layout === 'row' ? 'Оберіть вагу або набір:' : 'Варіант:'}</span>
        <select
          id={selectId}
          className="select"
          value={currentOption.id}
          onChange={(e) => setSelectedOptionId(e.target.value)}
        >
          {dessert.options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label} — {opt.price} грн
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        className="btn"
        onClick={() => onAdd(dessert, currentOption)}
      >
        Додати до замовлення ({currentOption.price} грн)
      </button>
    </div>
  );
}
