import { withConvexProvider } from "../lib/convex";
import SoloChart from "./SoloChart";
import WeightList from "./WeightList";
import { api } from "../../convex/_generated/api";
import { useQuery } from "convex/react";
import RecordModal from "./RecordModal";

function MetricsComponent() {
  const weightData = useQuery(api.files.list);
  const percent = weightData && weightData.length > 1 ? Math.round((((weightData[weightData.length - 1].weight - weightData[0].weight) / weightData[weightData.length - 1].weight) * 100) * 10) / 10 : null;
  
  return (
    <main>
      <div className="flex md:flex-row flex-col justify-center items-center container mx-auto gap-6 p-4">
        <div className="md:w-80 w-full h-full flex-shrink-0">
          <RecordModal/>
          {percent ? 
            <p className={percent > 0 ? "text-red-700" : "text-green-800"}>{percent}</p>
            :
            <p>N/A</p>
          }           
        </div>
        <div className="flex-1 min-w-0">
          <SoloChart/>
        </div>
      </div>
      <div className="container mx-auto">
        <WeightList/>
      </div>
    </main>
  );
}

const MetricsPage = withConvexProvider(MetricsComponent);
export default MetricsPage;
