import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { FormEvent } from "react";
import { useState } from "react";


const JoinGroup = () => {
    const [easyID, setEasyID] = useState<string>("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        try {
            const joinGroup = useMutation(api.group.joinGroupWithCode);
            joinGroup({
                inviteCode: easyID
            });
            alert("Joined group successfully");
        }
        catch(error){
            alert("Failed to join group: " + error);
        }
        finally{
            setEasyID("");
        }

    }


    return (
        <form onSubmit={handleSubmit}>
            <div className="flex flex-col">
                <label htmlFor="name" className="text-sm font-medium mb-1">
                Group Name
                </label>
                <input
                    id="name"
                    type="text"
                    value={easyID}
                    onChange={(e) => {
                    setEasyID(e.target.value);
                    }}
                    placeholder="Enter group ID"
                    className={`border rounded px-2 py-1 border-gray-300"}`}
                />
                <button
                    type="submit"
                    disabled={easyID === ""}
                    className={`btn mt-2 ${
                        easyID
                        ? "btn-disabled"
                        : "btn-primary"
                    }`}
                    >
                    Join Group
                </button>
            </div>
        </form>
    )

}

export default JoinGroup;