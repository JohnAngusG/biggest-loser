import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import type { Doc } from "../../convex/_generated/dataModel";

type Weight = Doc<"weight">;

type GroupChartProps = {
  groupData: Weight[][]; // array of users, each with their weights
};

const COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
];

const GroupChart = ({ groupData }: GroupChartProps) => {
  const { chartData, users } = useMemo(() => {
    // users: [{ id, name, key }]
    const users = groupData.map((uw) => ({
      id: uw[uw.length - 1].user,
      name: uw[uw.length - 1].name?.split(" ")[0],
      key: `u_${uw[0].user}`, // unique field name in chart rows
    }));

    // Build a date->weight map per user for quick lookup
    const userMaps = groupData.map((uw) => {
      const m = new Map<string, number>();
      uw.forEach((entry) => {
        // normalize to ISO date string so keys are consistent
        const iso = new Date(entry.date).toISOString();
        m.set(iso, entry.weight);
      });
      return m;
    });

    // Collect all unique dates (ISO strings) and sort ascending
    const dateSet = new Set<string>();
    groupData.forEach((uw) =>
      uw.forEach((entry) => dateSet.add(new Date(entry.date).toISOString())),
    );
    const sortedDates = Array.from(dateSet).sort(
      (a, b) => Date.parse(a) - Date.parse(b),
    );

    // Build chart rows: { date: iso, formattedDate, u_<id>: number|null, ... }
    const chartData = sortedDates.map((iso) => {
      const row: any = {
        date: iso,
        formattedDate: new Date(iso).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      };
      users.forEach((u, idx) => {
        const val = userMaps[idx].get(iso);
        row[u.key] = typeof val === "number" ? val : null; // null => gap
      });
      return row;
    });

    return { chartData, users };
  }, [groupData]);

  // optional y-domain padding so lines don't sit on the edge
  const allWeights = groupData.flatMap((uw) => uw.map((e) => e.weight));
  const min = Math.min(...allWeights);
  const max = Math.max(...allWeights);
  const padding = Math.max(2, Math.round((max - min) * 0.08));
  const yDomain: [number, number] = [
    Math.floor(min - padding),
    Math.ceil(max + padding),
  ];

  return (
    <div className="p-6 bg-white w-full">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Group Weight Progress
      </h1>
      <div className="bg-gray-50 p-4 rounded-lg">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            {/* X-axis uses the combined timeline */}
            <XAxis
              dataKey="formattedDate"
              stroke="#666"
              tick={{ fontSize: 12 }}
            />
            <YAxis
              domain={yDomain}
              stroke="#666"
              tick={{ fontSize: 12 }}
              label={{
                value: "Weight (lbs)",
                angle: -90,
                position: "insideLeft",
              }}
            />
            <Tooltip
              labelFormatter={(label) =>
                // format tooltip base label (which is formattedDate)
                `${label}`
              }
            />
            <Legend
              formatter={(value, entry) => (
                // color the legend label with the same stroke color
                <span style={{ color: (entry as any).color }}>{value}</span>
              )}
            />

            {users.map((u, idx) => (
              <Line
                key={u.id}
                dataKey={u.key} // unique series field
                name={u.name} // label shown in legend
                stroke={COLORS[idx % COLORS.length]}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                connectNulls={true} // do NOT connect across missing points (keeps gaps)
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default GroupChart;
