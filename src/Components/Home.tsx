import { AuthLoading } from "convex/react";
import { withConvexProvider } from "../lib/convex";
import Loading from "./Loading";

function HomeComponent() {
  return (
    <main>
      <AuthLoading>
        <Loading />
      </AuthLoading>
    </main>
  );
}

const Home = withConvexProvider(HomeComponent);
export default Home;
