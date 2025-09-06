import { css } from "../styled-system/css";
import { circle, hstack } from "../styled-system/patterns";

function App() {
  return (
    <>
      <div className={hstack({ gap: 4 })}>
        <div className={circle({ size: 12, overflow: "hidden" })}>
          <img src="https://avatars.githubusercontent.com/u/46487703?v=4" />
        </div>

        <div className={css({ display: "none", md: { display: "block" } })}>
          <h2 className={css({ fontWeight: 600 })}>Panos Tourlas</h2>
          <p className={css({ color: "#7d7d7d" })}>ptourlas@yopmail.com</p>
        </div>
      </div>
    </>
  );
}

export default App;
