import { css, cva } from "../../styled-system/css";
import { circle, hstack } from "../../styled-system/patterns";

export interface ICardProps {
  selected: boolean;
  name: string;
  email?: string;
  imageSrc?: string;
  onClick: () => void;
}

export function Card({ selected, name, email, imageSrc, onClick }: ICardProps) {
  return (
    <div
      className={cardContainer({ visual: selected ? "selected" : "default" })}
      onClick={onClick}
    >
      <div className={hstack({ gap: 4 })}>
        <div className={circle({ size: 16, overflow: "hidden" })}>
          <img
            src={imageSrc ?? "https://placehold.co/80x80?font=roboto&text=N/A"}
          />
        </div>

        <div className={css({ display: "none", md: { display: "block" } })}>
          <h2 className={css({ fontWeight: 600 })}>{name}</h2>
          <p className={css({ color: selected ? "#e8e8e8" : "#7d7d7d" })}>
            {email}
          </p>
        </div>
      </div>
    </div>
  );
}

const cardContainer = cva({
  base: {
    paddingTop: 2,
    paddingBottom: 2,
    paddingInline: 4,
  },

  variants: {
    visual: {
      default: {
        color: "black",
        _hover: { backgroundColor: "#e8e8e8" },
      },
      selected: { backgroundColor: "#1b68b3", color: "white" },
    },
  },
});
