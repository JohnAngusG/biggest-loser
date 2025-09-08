
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { withConvexProvider } from "../lib/convex";

function HomeComponent() {
  return (
    <main>
      <AuthLoading>
        <div className="flex flex-1 h-screen justify-center items-center mx-auto">
          <span className="loading loading-spinner loading-xl"></span>
        </div>
      </AuthLoading>
    </main>
  );
}

const Home = withConvexProvider(HomeComponent);
export default Home;
