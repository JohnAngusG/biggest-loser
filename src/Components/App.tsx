import { SignInButton, UserButton } from "@clerk/clerk-react";
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { withConvexProvider } from "../lib/convex";
import RecordForm from "./RecordForm";
import WeightList from "./WeightList";
import SoloChart from "./SoloChart";

function AppComponent() {
  return (
    <main>
      <Unauthenticated>
        <SignInButton />
      </Unauthenticated>
      <Authenticated>
        <UserButton />
        <RecordForm />
        <WeightList />
        <SoloChart />
      </Authenticated>
      <AuthLoading>
        <div className="flex flex-1 h-screen justify-center items-center mx-auto">
          <span className="loading loading-spinner loading-xl"></span>
        </div>
      </AuthLoading>
    </main>
  );
}

const App = withConvexProvider(AppComponent);
export default App;
