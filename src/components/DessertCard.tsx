import { useMemo, type ReactNode } from 'react';
import type { Dessert, DessertOption } from '../data/desserts';
import { DessertMedia } from './desserts/DessertMedia';
import { DessertOptionPicker } from './desserts/DessertOptionPicker';
import { FlavorBadges } from './desserts/FlavorBadges';
import {
  DessertCardContext,
  useDessertCardContext,
} from './desserts/dessertCardContext';

interface DessertCardProps {
  dessert: Dessert;
  className?: string;
  children: ReactNode;
}

export function DessertCard({
  dessert,
  className = '',
  children,
}: DessertCardProps) {
  const contextValue = useMemo(() => ({ dessert }), [dessert]);

  return (
    <DessertCardContext.Provider value={contextValue}>
      <article className={`card ${className}`.trim()}>{children}</article>
    </DessertCardContext.Provider>
  );
}

interface DessertCardImageProps {
  size?: 'card' | 'details';
}

function DessertCardImage({ size = 'card' }: DessertCardImageProps) {
  const { dessert } = useDessertCardContext();

  return (
    <DessertMedia
      title={dessert.title}
      imageUrl={dessert.imageUrl}
      photoInProgress={dessert.photoInProgress}
      size={size}
    />
  );
}

interface DessertCardBodyProps {
  titleAs?: 'h1' | 'h2' | 'h3';
}

function DessertCardBody({ titleAs = 'h2' }: DessertCardBodyProps) {
  const { dessert } = useDessertCardContext();
  const TitleTag = titleAs;
  const titleClassName =
    titleAs === 'h1' ? 'card-title page-title' : 'card-title';

  return (
    <>
      <TitleTag className={titleClassName}>{dessert.title}</TitleTag>
      <p className="card-desc">{dessert.description}</p>
    </>
  );
}

interface DessertCardFlavorsProps {
  heading?: string;
  headingAs?: 'h2' | 'h3';
}

function DessertCardFlavors({
  heading,
  headingAs = 'h3',
}: DessertCardFlavorsProps) {
  const { dessert } = useDessertCardContext();

  return (
    <FlavorBadges
      flavors={dessert.flavors}
      heading={heading}
      headingAs={headingAs}
    />
  );
}

interface DessertCardPickerProps {
  onAdd: (dessert: Dessert, option: DessertOption) => void;
  layout?: 'column' | 'row';
}

function DessertCardPicker({
  onAdd,
  layout = 'column',
}: DessertCardPickerProps) {
  const { dessert } = useDessertCardContext();

  return (
    <DessertOptionPicker dessert={dessert} onAdd={onAdd} layout={layout} />
  );
}

interface DessertCardActionsProps {
  children: ReactNode;
}

function DessertCardActions({ children }: DessertCardActionsProps) {
  return <div className="card-actions">{children}</div>;
}

DessertCard.Image = DessertCardImage;
DessertCard.Body = DessertCardBody;
DessertCard.Flavors = DessertCardFlavors;
DessertCard.Picker = DessertCardPicker;
DessertCard.Actions = DessertCardActions;
