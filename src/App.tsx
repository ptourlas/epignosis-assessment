import { useQuery } from "@tanstack/react-query";
import { flex, stack } from "../styled-system/patterns";
import { getAllUsers } from "./api/client";
import { Card } from "./components/Card";
import Form from "./components/Form";
import { useStore } from "./store";
import type { User } from "./types";
import { dummyCardProps } from "./utils/dummyCardProps";

function App() {
  const { selectedUser, selectUser } = useStore();

  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  return (
    <div className={splitScreen}>
      {/* Left Column */}
      <div className={usersContainer}>
        {isLoading ? (
          <Card {...dummyCardProps} />
        ) : (
          data.map((u: User) => (
            <Card
              key={u.id}
              name={u.name}
              email={u.email}
              imageSrc={u.photo}
              selected={selectedUser?.id === u.id}
              onClick={() => selectUser(u)}
            />
          ))
        )}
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
