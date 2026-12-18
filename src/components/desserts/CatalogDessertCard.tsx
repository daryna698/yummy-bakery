import { memo } from 'react';
import { Link } from 'react-router';
import type { Dessert, DessertOption } from '../../data/desserts';
import { DessertCard } from '../DessertCard';

interface CatalogDessertCardProps {
  dessert: Dessert;
  onAdd: (dessert: Dessert, option: DessertOption) => void;
}

export const CatalogDessertCard = memo(function CatalogDessertCard({
  dessert,
  onAdd,
}: CatalogDessertCardProps) {
  return (
    <DessertCard dessert={dessert}>
      <div>
        <DessertCard.Image />
        <DessertCard.Body />
        <DessertCard.Flavors />
      </div>

      <DessertCard.Actions>
        <DessertCard.Picker onAdd={onAdd} />
        <Link to={`/desserts/${dessert.id}`} className="btn-secondary">
          Детальніше про виріб
        </Link>
      </DessertCard.Actions>
    </DessertCard>
  );
});
