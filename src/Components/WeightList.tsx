import type { Doc } from "../../convex/_generated/dataModel";

type Weight = Doc<"weight">;

interface WeightWithUrl extends Weight {
  url: string | null; // null when no progressPic
}

interface WeightListProps {
  weightData: WeightWithUrl[] | undefined;
}


const WeightList = ({weightData}: WeightListProps ) => {
  weightData?.reverse();
  
  if (weightData === undefined) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-xl font-semibold mb-4">Entries</h2>
      {weightData.map((record) => (
        <div
          key={record._id}
          className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
        >
          {record.url ? (
            <img
              src={record.url}
              alt="Progress photo"
              className="w-16 h-16 object-cover rounded-lg"
            />
          ) : (
            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-xs text-gray-400">No pic</span>
            </div>
          )}

          <div className="flex-1">
            <div className="font-semibold text-lg text-black">
              {record.weight} lbs
            </div>
            <div className="text-sm text-gray-600">
              {new Date(record.date).toLocaleString()}
            </div>
          </div>

          {record.url && (
            <button
              onClick={() => window.open(record.url!, "_blank")}
              className="text-blue-500 text-sm hover:underline"
            >
              Full Picture
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default WeightList;
