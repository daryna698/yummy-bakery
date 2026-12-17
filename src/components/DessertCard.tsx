import { Link } from 'react-router';
import type { Dessert, DessertOption } from '../data/desserts';
import { DessertMedia } from './desserts/DessertMedia';
import { DessertOptionPicker } from './desserts/DessertOptionPicker';
import { FlavorBadges } from './desserts/FlavorBadges';

interface DessertCardProps {
  dessert: Dessert;
  onSelectOption: (dessert: Dessert, option: DessertOption) => void;
}

export function DessertCard({ dessert, onSelectOption }: DessertCardProps) {
  return (
    <article className="card">
      <div>
        <DessertMedia
          title={dessert.title}
          imageUrl={dessert.imageUrl}
          photoInProgress={dessert.photoInProgress}
        />

        <h2 className="card-title">{dessert.title}</h2>
        <p className="card-desc">{dessert.description}</p>

        <FlavorBadges flavors={dessert.flavors} />
      </div>

      <div className="card-actions">
        <DessertOptionPicker dessert={dessert} onAdd={onSelectOption} />

        <Link to={`/desserts/${dessert.id}`} className="btn-secondary">
          Детальніше про виріб
        </Link>
      </div>
    </article>
  );
}
