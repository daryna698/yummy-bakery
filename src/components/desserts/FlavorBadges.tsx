interface FlavorBadgesProps {
  flavors?: string[];
  heading?: string;
  headingAs?: 'h2' | 'h3';
}

export function FlavorBadges({
  flavors,
  heading,
  headingAs = 'h3',
}: FlavorBadgesProps) {
  if (!flavors || flavors.length === 0) {
    return null;
  }

  const HeadingTag = headingAs;

  return (
    <div>
      {heading && (
        <HeadingTag className="flavors-heading">{heading}</HeadingTag>
      )}
      <div className="flavors" aria-label="Доступні смаки">
        {flavors.map((flavor) => (
          <span key={flavor} className="badge">
            {flavor}
          </span>
        ))}
      </div>
    </div>
  );
}
