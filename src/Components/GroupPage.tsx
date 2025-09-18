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
    <main>
      {group ? (
        <div className="container mx-auto">
          <GroupInvite easyGroupID={group.inviteCode} />
          <GroupTable groupData={groupData ?? []}/>
          <GroupChart groupData={groupData ?? []}/>
        </div>
      ) : (
        <div className="container mx-auto h-screen flex md:flex-row flex-col justify-center items-center gap-6">
          <GroupForm />
          <JoinGroup />
        </div>
      )}
    </main>
  );
}

const GroupPage = withConvexProvider(GroupPageComponent);
export default GroupPage;
