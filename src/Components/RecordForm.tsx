import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { FormEvent } from "react";
import { useRef, useState } from "react";
import { requestFormReset } from "react-dom";

const RecordForm = () => {
    const generateUploadUrl = useMutation(api.files.generateUploadUrl);
    const saveRecord = useMutation(api.files.saveWeightRecord);
    const imageInput = useRef<HTMLInputElement>(null);
    const dateInput = useRef<HTMLInputElement>(null);
    
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [weight, setWeight] = useState<string>(''); // Keep as string for better input handling
    const [recordDate, setRecordDate] = useState<string>(
        new Date().toISOString().slice(0, 16) // Default to current datetime
    );
    const [errors, setErrors] = useState<{weight?: string; date?: string}>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Validation functions
    const validateWeight = (weightValue: string): string | null => {
        if (!weightValue.trim()) return "Weight is required";
        
        const numWeight = parseFloat(weightValue);
        if (isNaN(numWeight)) return "Weight must be a valid number";
        if (numWeight <= 0) return "Weight must be greater than 0";
        if (numWeight > 1000) return "Weight seems unrealistic (max 1000)";
        
        // Check for reasonable decimal places (max 1 decimal place)
        if (weightValue.includes('.') && weightValue.split('.')[1].length > 1) {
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
            setErrors(prev => ({ ...prev, weight: undefined }));
        }
    };

    const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setRecordDate(value);
        
        // Clear date error when user changes date
        if (errors.date) {
            setErrors(prev => ({ ...prev, date: undefined }));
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
                date: dateError || undefined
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
                date: recordDate // Use the selected date/time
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
        setWeight('');
        setRecordDate(new Date().toISOString().slice(0, 16));
        setErrors({});
        imageInput.current!.value = "";
            
    }

    return (
        <form onSubmit={handleSendImage} className="container flex flex-col justify-center items-center mx-auto gap-3">
            <div className="flex flex-col gap-2">
                {/* Date/Time Input */}
                <div className="flex flex-col">
                    <label htmlFor="record-date" className="text-sm font-medium mb-1">
                        Date & Time
                    </label>
                    <input 
                        id="record-date"
                        type='datetime-local'
                        value={recordDate}
                        onChange={handleDateChange}
                        ref={dateInput}
                        className={`border rounded px-2 py-1 ${errors.date ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.date && <span className="text-red-500 text-xs mt-1">{errors.date}</span>}
                </div>

                {/* Weight Input */}
                <div className="flex flex-col">
                    <label htmlFor="weight" className="text-sm font-medium mb-1">
                        Weight (lbs)
                    </label>
                    <input 
                        id="weight"
                        type="number"
                        step="0.1"
                        value={weight}
                        onChange={handleWeightChange}
                        placeholder="Enter your weight"
                        className={`border rounded px-2 py-1 ${errors.weight ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.weight && <span className="text-red-500 text-xs mt-1">{errors.weight}</span>}
                </div>
            </div>

            {/* Image Input */}
            <div className="flex flex-col">
                <label htmlFor="weight-image" className="text-sm font-medium mb-1">
                    Progress Photo
                </label>
                <input
                    id="weight-image"
                    type="file"
                    accept="image/*"
                    ref={imageInput}
                    onChange={(event) => setSelectedImage(event.target.files![0])}
                    disabled={selectedImage !== null}
                    className="btn btn-primary"
                />
                {selectedImage && (
                    <img
                        src={URL.createObjectURL(selectedImage)}
                        alt="preview image"
                        className="mt-2 max-w-xs max-h-48 rounded"
                    />
                )}
            </div>
            
            <div className="flex flex-row gap-3">
                <button
                    type="submit"
                    disabled={selectedImage === null || isSubmitting}
                    className={`btn ${
                        selectedImage === null || isSubmitting ? "btn-disabled" : "btn-success"
                    }`}
                >
                    {isSubmitting ? "Saving..." : "Save Weight Record"}
                </button>
                <button className="btn btn-error" onClick={resetForm}>Reset</button>
            </div>
            
        </form>
    );
}

export default RecordForm;