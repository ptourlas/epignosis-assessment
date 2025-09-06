import { flex, stack } from "../styled-system/patterns";
import { Card } from "./components/Card";
import Form from "./components/Form";
import { dummy_users } from "./constants/dummy_users";
import type { User } from "./constants/dummy_users";

function App() {
  return (
    <div className={splitScreen}>
      {/* Left Column */}
      <div className={usersContainer}>
        {dummy_users.map((u: User) => (
          <Card key={u.id} name={u.name} email={u.email} imageSrc={u.photo} />
        ))}
      </div>

      {/* Right column */}
      <div className={formContainer}>
        <Form />
      </div>
    </div>
  );
}

export default App;

const splitScreen = flex({ direction: "row", padding: "1", h: "100vh" });

const formContainer = flex({
  width: "100%",
  direction: "column",
});

const usersContainer = stack({
  gap: 1,
  width: "30%",
  md: { width: "100%" },
  overflowY: "auto",
});
