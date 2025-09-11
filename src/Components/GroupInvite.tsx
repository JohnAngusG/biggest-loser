const GroupInvite = ({easyGroupID} : {easyGroupID: string}) => (
    <div className="stat" data-theme="light">
        <div className="stat-title">Group ID</div>
        <div className="stat-value text-lg">{easyGroupID}</div>
        <div className="stat-desc">Invite people to your group!</div>
    </div>
)

export default GroupInvite;