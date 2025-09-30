import { AuthLoading } from "convex/react";
import { withConvexProvider } from "../lib/convex";
import Loading from "./Loading";

function HomeComponent() {
  return (
    <main>
      <main className="container mx-auto p-6 space-y-6">
        {/* Welcome */}
        <h1 className="text-3xl font-bold">Welcome back, John 👋</h1>

        {/* Personal Stats */}
        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Current Weight</div>
            <div className="stat-value">206 lbs</div>
          </div>
          <div className="stat">
            <div className="stat-title">Total Lost</div>
            <div className="stat-value text-success">-23 lbs</div>
          </div>
          <div className="stat">
            <div className="stat-title">Streak</div>
            <div className="stat-value">14 days</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4">
          <button className="btn btn-primary w-full">Log Weight</button>
          <button className="btn btn-outline w-full">Upload Picture</button>
          <button className="btn btn-secondary w-full">
            Join / Create Group
          </button>
        </div>

        {/* Progress Chart */}
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">Your Progress</h2>
            {/* Recharts mini line chart here */}
          </div>
        </div>

        {/* Groups Section */}
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">Your Groups</h2>
            <ul className="menu menu-compact">
              <li>
                <a>Biggest Loser (Rank #2)</a>
              </li>
              <li>
                <a>Workplace Challenge (Rank #5)</a>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </main>
  );
}

const Home = withConvexProvider(HomeComponent);
export default Home;
