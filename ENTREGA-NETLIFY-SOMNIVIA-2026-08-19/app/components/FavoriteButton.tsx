import { Heart } from "lucide-react";

export function FavoriteButton({
  active,
  onToggle,
  sessionTitle,
}: {
  active: boolean;
  onToggle: () => void;
  sessionTitle: string;
}) {
  return (
    <button
      type="button"
      className={`favorite-button${active ? " is-active" : ""}`}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      aria-pressed={active}
      aria-label={`${active ? "Quitar" : "Añadir"} ${sessionTitle} ${
        active ? "de" : "a"
      } favoritos`}
    >
      <Heart aria-hidden="true" fill={active ? "currentColor" : "none"} />
    </button>
  );
}
