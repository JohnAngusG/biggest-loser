import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { FormEvent } from "react";
import { useRef, useState, useEffect } from "react";

const RecordForm = () => {
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const saveRecord = useMutation(api.files.saveWeightRecord);
  const imageInput = useRef<HTMLInputElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [weight, setWeight] = useState<string>(""); // Keep as string for better input handling
  const [recordDate, setRecordDate] = useState<string>(
    new Date().toISOString().slice(0, 16), // Default to current datetime
  );
  const [errors, setErrors] = useState<{ weight?: string; date?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Force dark theme on component mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // Validation functions
  const validateWeight = (weightValue: string): string | null => {
    if (!weightValue.trim()) return "Weight is required";

    const numWeight = parseFloat(weightValue);
    if (isNaN(numWeight)) return "Weight must be a valid number";
    if (numWeight <= 0) return "Weight must be greater than 0";
    if (numWeight > 1000) return "Weight seems unrealistic (max 1000)";

    // Check for reasonable decimal places (max 1 decimal place)
    if (weightValue.includes(".") && weightValue.split(".")[1].length > 1) {
      return "Weight can have at most 1 decimal place";
    }

    return null;
  };

  const validateDate = (dateValue: string): string | null => {
    if (!dateValue) return "Date and time are required";

    const selectedDateTime = new Date(dateValue);
    const now = new Date();

    if (selectedDateTime > now) {
      return "Cannot record future weight measurements";
    }

    // Optional: Check if date is too far in the past (e.g., more than 10 years)
    const tenYearsAgo = new Date();
    tenYearsAgo.setFullYear(tenYearsAgo.getFullYear() - 10);
    if (selectedDateTime < tenYearsAgo) {
      return "Date cannot be more than 10 years ago";
    }

    return null;
  };

  const handleWeightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setWeight(value);

    // Clear weight error when user starts typing
    if (errors.weight) {
      setErrors((prev) => ({ ...prev, weight: undefined }));
    }
  };

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setRecordDate(value);

    // Clear date error when user changes date
    if (errors.date) {
      setErrors((prev) => ({ ...prev, date: undefined }));
    }
  };

  async function handleSendImage(event: FormEvent) {
    event.preventDefault();

    // Validate all fields
    const weightError = validateWeight(weight);
    const dateError = validateDate(recordDate);

    if (weightError || dateError) {
      setErrors({
        weight: weightError || undefined,
        date: dateError || undefined,
      });
      return;
    }

    if (!selectedImage) {
      alert("Please select an image");
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload image
      const postUrl = await generateUploadUrl();
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": selectedImage.type },
        body: selectedImage,
      });

      if (!result.ok) {
        throw new Error("Failed to upload image");
      }

      const { storageId } = await result.json();

      await saveRecord({
        storageId: storageId,
        weight: parseFloat(weight), // Convert to number after validation
        date: recordDate, // Use the selected date/time
      });

      resetForm();
      // Optional: Show success message
      alert("Weight record saved successfully!");
    } catch (error) {
      console.error("Error saving weight record:", error);
      alert("Failed to save weight record. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const resetForm = () => {
    setSelectedImage(null);
    setWeight("");
    setRecordDate(new Date().toISOString().slice(0, 16));
    setErrors({});
    imageInput.current!.value = "";
  };

  return (
      <div className="card w-full max-w-md bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-base-content mb-6 justify-center">Weight Entry</h2>
          <p className="text-base-content/70 text-sm mb-4 text-center">
            Enter your weight information and accompanying progress picture.
          </p>
          
          <form onSubmit={handleSendImage} className="space-y-4">
            {/* Date/Time Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Date & Time</span>
              </label>
              <input
                id="record-date"
                type="datetime-local"
                value={recordDate}
                onChange={handleDateChange}
                ref={dateInput}
                className={`input input-bordered w-full ${
                  errors.date ? "input-error" : ""
                }`}
              />
              {errors.date && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.date}</span>
                </label>
              )}
            </div>

            {/* Weight Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Weight (lbs)</span>
              </label>
              <input
                id="weight"
                type="number"
                step="0.1"
                value={weight}
                onChange={handleWeightChange}
                placeholder="Enter your weight"
                className={`input input-bordered w-full ${
                  errors.weight ? "input-error" : ""
                }`}
              />
              {errors.weight && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.weight}</span>
                </label>
              )}
            </div>

            {/* Image Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Progress Photo</span>
              </label>
              <input
                id="weight-image"
                type="file"
                accept="image/*"
                ref={imageInput}
                onChange={(event) => setSelectedImage(event.target.files![0])}
                disabled={selectedImage !== null}
                className="file-input file-input-bordered file-input-primary w-full"
              />
              {selectedImage && (
                <div className="mt-3">
                  <img
                    src={URL.createObjectURL(selectedImage)}
                    alt="preview image"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            <div className="card-actions justify-center mt-6 gap-3">
              <button
                type="submit"
                disabled={selectedImage === null || isSubmitting}
                className="btn btn-success"
              >
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-xs"></span>
                    Saving...
                  </>
                ) : (
                  "Save Weight Record"
                )}
              </button>
              <button 
                type="button" 
                className="btn btn-error" 
                onClick={resetForm}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
  );
};

export default RecordForm;