import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api'; // Adjust path as needed

const WeightList = () => {
  const weights = useQuery(api.files.list); // Replace 'yourFileName' with your actual file name

  if (weights === undefined) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-xl font-semibold mb-4">Weight Records</h2>
      
      {weights.map((record) => (
        <div key={record._id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
          {/* Thumbnail */}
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
          
          {/* Details */}
          <div className="flex-1">
            <div className="font-semibold text-lg">{record.weight} lbs</div>
            <div className="text-sm text-gray-600">{new Date(record.date).toLocaleString()}</div>
          </div>
          
          {/* Full size image link */}
          {record.url && (
            <button 
              onClick={() => window.open(record.url, '_blank')}
              className="text-blue-500 text-sm hover:underline"
            >
              View Full Picture
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default WeightList;