const GroupInvite = ({ easyGroupID }: { easyGroupID: string }) => (
  <div className="md:w-80 w-full h-full flex flex-col flex-shrink-0 justify-center items-center gap-3">
    <div className="stat" data-theme="light">
      <div className="stat-title">Group ID</div>
      <div className="stat-value text-lg">{easyGroupID}</div>
      <div className="stat-desc">Invite people to your group!</div>
    </div>
  </div>
);

export default GroupInvite;
