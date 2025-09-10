import { withConvexProvider } from "../lib/convex";
import SoloChart from "./SoloChart";
import WeightList from "./WeightList";
import { api } from "../../convex/_generated/api";
import { useQuery } from "convex/react";
import RecordModal from "./RecordModal";
import { useUser } from "@clerk/clerk-react";

function MetricsComponent() {
  const { user, isLoaded } = useUser();
  const weightData = useQuery(api.files.list, isLoaded && user ? {} : "skip");

  const percent =
    weightData && weightData.length > 1
      ? (Math.round(
          ((weightData[0].weight - weightData[weightData.length - 1].weight) /
            weightData[0].weight) *
            100 *
            10,
        ) /
          10) *
        -1
      : null;

  return (
    <main>
      <div className="flex md:flex-row flex-col justify-center items-center container mx-auto gap-6 p-4">
        <div className="md:w-80 w-full h-full flex flex-col flex-shrink-0 justify-center items-center gap-3">
          <div className="flex flex-col justify-center items-center gap-3">
            <div className="stats stats-vertical shadow" data-theme="light">
              <div className="stat">
                <div className="stat-title">Initial Weight</div>
                <div className="stat-value">
                  {weightData && weightData[0].weight} lbs
                </div>
              </div>

              <div className="stat">
                <div className="stat-title">Current Weight</div>
                <div className="stat-value">
                  {weightData && weightData[weightData.length - 1].weight} lbs
                </div>
              </div>
              
              {percent ? (
                <div className="stat">
                  <div className="stat-title">Percentage Lost</div>
                  <div
                    className={`stat-value ${percent > 0 ? "text-red-700" : "text-green-800"}`}
                  >
                    {percent}%
                  </div>
                </div>
              ) : (
                <p>N/A</p>
              )}
            </div>
          </div>
          <RecordModal />
        </div>
        <div className="flex-1 min-w-0">
          <SoloChart weightData={weightData} />
        </div>
      </div>
      <div className="container mx-auto">
        <WeightList weightData={weightData?.toReversed()} />
      </div>
    </main>
  );
}

const MetricsPage = withConvexProvider(MetricsComponent);
export default MetricsPage;
