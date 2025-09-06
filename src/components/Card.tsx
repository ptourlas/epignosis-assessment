import { css } from "../../styled-system/css";
import { circle, hstack } from "../../styled-system/patterns";

interface ICardProps {
  name: string;
  email?: string;
  imageSrc?: string;
}

export function Card({ name, email, imageSrc }: ICardProps) {
  return (
    <div className={cardContainer}>
      <div className={hstack({ gap: 4 })}>
        <div className={circle({ size: 16, overflow: "hidden" })}>
          <img
            src={imageSrc ?? "https://placehold.co/80x80?font=roboto&text=N/A"}
          />
        </div>

        <div className={css({ display: "none", md: { display: "block" } })}>
          <h2 className={css({ fontWeight: 600 })}>{name}</h2>
          <p className={css({ color: "#7d7d7d" })}>{email}</p>
        </div>
      </div>
    </div>
  );
}

const cardContainer = css({
  _hover: { backgroundColor: "#e8e8e8" },
  paddingInline: 4,
  paddingTop: 2,
  paddingBottom: 2,
});
