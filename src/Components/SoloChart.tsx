import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const SoloChart = () => {
  // Sample data matching your schema structure
  const weightData = useQuery(api.files.list);
  // Calculate progress metrics

  // Format data for chart
  const chartData = useMemo(() => {
    if (!weightData) return [];
    return weightData
      .map((entry) => ({
        ...entry,
        formattedDate: new Date(entry.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        sortDate: new Date(entry.date),
      }))
      .sort((a, b) => a.sortDate.getTime() - b.sortDate.getTime());
  }, [weightData]);

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Weight Progress Tracker
      </h1>
      <div className="bg-gray-50 p-4 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-black">
          Weight Over Time
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="formattedDate"
              stroke="#666"
              tick={{ fontSize: 12 }}
            />
            <YAxis
              domain={["dataMin - 2", "dataMax + 2"]}
              stroke="#666"
              tick={{ fontSize: 12 }}
              label={{
                value: "Weight (lbs)",
                angle: -90,
                position: "insideLeft",
              }}
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: "#3b82f6", strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, fill: "#1e40af" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SoloChart;
