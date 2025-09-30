import { useQuery } from "convex/react";
import { withConvexProvider } from "../lib/convex";
import GroupForm from "./GroupForm";
import { api } from "../../convex/_generated/api";
import GroupInvite from "./GroupInvite";
import Loading from "./Loading";
import JoinGroup from "./JoinGroup";
import { useAuth } from "@clerk/clerk-react";
import GroupTable from "./GroupTable";
import GroupChart from "./GroupChart";

function GroupPageComponent() {
  const { isLoaded, isSignedIn } = useAuth();

  const group = useQuery(
    api.group.getGroup,
    isLoaded && isSignedIn ? {} : "skip",
  );

  const groupData = useQuery(
    api.group.getGroupMetrics,
    isLoaded && isSignedIn && group ? { inviteCode: group.inviteCode } : "skip",
  );

  if (!isLoaded) {
    return <Loading />;
  }

  return (
    <>
      {group ? (
        <main className="container mx-auto p-6 grid lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Group Invite */}
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title">Group Invite</h2>
                <GroupInvite easyGroupID={group.inviteCode} />
              </div>
            </div>

            {/* Leaderboard Table */}
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title">Leaderboard</h2>
                <GroupTable groupData={groupData ?? []} />
              </div>
            </div>
          </div>

          {/* Right Column (Chart) */}
          <div className="card bg-base-100 shadow lg:col-span-1">
            <div className="card-body">
              <h2 className="card-title">Group Weight Progress</h2>
              <GroupChart groupData={groupData ?? []} />
            </div>
          </div>
        </main>
      ) : (
        <div className="container mx-auto h-screen flex md:flex-row flex-col justify-center items-center gap-6">
          <GroupForm />
          <JoinGroup />
        </div>
      )}
    </>
  );
}

const GroupPage = withConvexProvider(GroupPageComponent);
export default GroupPage;
