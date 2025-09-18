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
        <table className="table">
            {/* head */}
            <thead>
            <tr>
                <th></th>
                <th>Name</th>
                <th>Starting Weight</th>
                <th>Current Weight</th>
                <th>Percent Lost</th>
            </tr>
            </thead>
            <tbody>
            {/* row 1 */}
            {sortedGroupData.map((userWeights) => {
                return (
                <tr key={userWeights[0].user}>
                    <th></th>
                    <td>{userWeights[userWeights.length - 1].name?.split(" ")[0]}</td>
                    <td>{userWeights[0].weight}</td>
                    <td>{userWeights[userWeights.length - 1].weight}</td>
                    <td>
                        {Math.round(
                            ((userWeights[0].weight -
                            userWeights[userWeights.length - 1].weight) /
                            userWeights[0].weight) *
                            100 *
                            10,
                        ) / 10}%
                    </td>
                </tr>
                );
            })}
            </tbody>
        </table>
        </div>
    );
};

export default GroupTable;
