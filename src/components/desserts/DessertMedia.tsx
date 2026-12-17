interface DessertMediaProps {
  title: string;
  imageUrl?: string;
  photoInProgress?: boolean;
  size?: 'card' | 'details';
}

export function DessertMedia({
  title,
  imageUrl,
  photoInProgress,
  size = 'card',
}: DessertMediaProps) {
  if (photoInProgress) {
    return (
      <div
        className={`card-placeholder ${size === 'details' ? 'card-placeholder-lg' : ''}`.trim()}
      >
        <span>Фото в дорозі</span>
        <small>
          {size === 'details'
            ? 'Кожен набір — індивідуальний зі смаками, якими хочете'
            : 'Індивідуальний набір зі смаками на ваш вибір'}
        </small>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={title}
      className={`card-image ${size === 'details' ? 'card-image-lg' : ''}`.trim()}
      loading={size === 'card' ? 'lazy' : undefined}
    />
  );
}
