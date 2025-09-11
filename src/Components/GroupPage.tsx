import { useQuery } from "convex/react";
import { withConvexProvider } from "../lib/convex";
import GroupForm from "./GroupForm";
import { api } from "../../convex/_generated/api";
import GroupInvite from "./GroupInvite";
import Loading from "./Loading";
import JoinGroup from "./JoinGroup";


function GroupPageComponent() {
    const group = useQuery(api.group.getGroup);

    if(group === undefined){
        return (
            <Loading/>
        )
    }
    
    return (
        <main>
            {group 
                ? <GroupInvite easyGroupID={group.inviteCode}/>  
                : <div className="container mx-auto h-screen flex md:flex-row flex-col justify-center items-center gap-6">
                    <GroupForm/>
                    <JoinGroup/>
                    </div> }
        </main>
    );
}

const GroupPage = withConvexProvider(GroupPageComponent);
export default GroupPage;
