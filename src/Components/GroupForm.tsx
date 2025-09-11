import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { FormEvent } from "react";
import { useState } from "react";

const GroupForm = () => {
  const createGroup = useMutation(api.group.createGroup);
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const [errors, setErrors] = useState<{ weight?: string; date?: string }>({});
  const [isCreating, setIsCreating] = useState(false);

  // Validation functions

  const handleCreateGroup = async (event: FormEvent) => {
    event.preventDefault();
    setIsCreating(true);

    try {
      await createGroup({
        name: name,
        description: description,
      });

      resetForm();
      // Optional: Show success message
      alert("Group created successfully!");
    } catch (error) {
      console.error("Error creating group:", error);
      alert("Failed to create group. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const resetForm = () => {
    setDescription("");
    setName("");
    setErrors({});
  };

  return (
    <form
      onSubmit={handleCreateGroup}
      className="container flex flex-col justify-center items-center mx-auto gap-3"
    >
      <div className="flex flex-col gap-2">
    
        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm font-medium mb-1">
           Group Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="Enter group name"
            className={`border rounded px-2 py-1 border-gray-300"}`}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="description" className="text-sm font-medium mb-1">
            Group Description
          </label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
            placeholder="Enter group description"
            className={`border rounded px-2 py-1 border-gray-300"}`}
          />
        </div>
      </div>

      <div className="flex flex-row gap-3">
        <button
          type="submit"
          disabled={name === "" || isCreating || description === ""}
          className={`btn ${
            name === "" || isCreating || description === ""
              ? "btn-disabled"
              : "btn-success"
          }`}
        >
          {isCreating ? "Creating..." : "Create Group"}
        </button>
        <button className="btn btn-error" onClick={resetForm}>
          Reset
        </button>
      </div>
    </form>
  );
};

export default GroupForm;
