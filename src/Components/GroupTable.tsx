import type { Doc } from "../../convex/_generated/dataModel";

type Weight = Doc<"weight">;

const GroupTable = ({ groupData }: { groupData: Weight[][] }) => {
  const sortedGroupData = [...groupData].sort((a, b) => {
    const aStart = a[0].weight;
    const aEnd = a[a.length - 1].weight;
    const aPercent = ((aStart - aEnd) / aStart) * 100;

    const bStart = b[0].weight;
    const bEnd = b[b.length - 1].weight;
    const bPercent = ((bStart - bEnd) / bStart) * 100;

    return bPercent - aPercent; // descending
  });

  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th className="text-right">Starting</th>
            <th className="text-right">Current</th>
            <th className="text-right">Percent Lost</th>
          </tr>
        </thead>
        <tbody>
          {sortedGroupData.map((userWeights) => {
            const start = userWeights[0].weight;
            const end = userWeights[userWeights.length - 1].weight;
            const percent = ((start - end) / start) * 100;

            return (
              <tr key={userWeights[0].user}>
                <td>
                  {userWeights[userWeights.length - 1].name?.split(" ")[0]}
                </td>
                <td className="text-right">{start}</td>
                <td className="text-right">{end}</td>
                <td className="text-right">{percent.toFixed(1)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default GroupTable;
