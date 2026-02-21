import { UserButton } from "@stackframe/stack";
import ListofQuestions from "../components/ListofQuestions";

export default async function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center min-w-full">
      <div className="self-start pl-5 w-full top-4 absolute">
        <UserButton showUserInfo />
      </div>
      <div>
        <ListofQuestions />
      </div>
    </div>
  );
}
