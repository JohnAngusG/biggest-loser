import { useQuery } from "convex/react";
import { withConvexProvider } from "../lib/convex";
import GroupForm from "./GroupForm";
import { api } from "../../convex/_generated/api";
import GroupInvite from "./GroupInvite";

function GroupPageComponent() {
    const group = useQuery(api.group.getGroup);


    return (
        <main>
            {group ? <GroupInvite easyGroupID={group.inviteCode}/>  : <GroupForm/> }
        </main>
    );
}

const GroupPage = withConvexProvider(GroupPageComponent);
export default GroupPage;
