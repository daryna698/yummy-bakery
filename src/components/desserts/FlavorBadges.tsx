interface FlavorBadgesProps {
  flavors?: string[];
  heading?: string;
}

export function FlavorBadges({ flavors, heading }: FlavorBadgesProps) {
  if (!flavors || flavors.length === 0) {
    return null;
  }

  return (
    <div>
      {heading && <h3 className="flavors-heading">{heading}</h3>}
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
