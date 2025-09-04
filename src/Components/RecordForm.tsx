import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { FormEvent } from "react";
import { useRef, useState } from "react";

const RecordForm = () => {
    const generateUploadUrl = useMutation(api.files.generateUploadUrl);
    const saveRecord = useMutation(api.files.saveWeightRecord);
    const imageInput = useRef<HTMLInputElement>(null);
    const [selectedImage, setSelectedImage] = useState<File | null>(null);


    async function handleSendImage(event: FormEvent) {
        event.preventDefault();

        // Step 1: Get a short-lived upload URL
        const postUrl = await generateUploadUrl();
        // Step 2: POST the file to the URL
        const result = await fetch(postUrl, {
            method: "POST",
            headers: { "Content-Type": selectedImage!.type },
            body: selectedImage,
        });

        const { storageId } = await result.json();

        console.log(storageId);

        await saveRecord({ storageId: storageId, weight: 100, date: new Date().toISOString() });

        setSelectedImage(null);
        imageInput.current!.value = "";
    }


    return (
        <form onSubmit={handleSendImage}>
            <input
                type="file"
                accept="image/*"
                ref={imageInput}
                onChange={(event) => setSelectedImage(event.target.files![0])}
                disabled={selectedImage !== null}
            />
            <input
                type="submit"
                value="Send Image"
                disabled={selectedImage === null}
            />
        </form>
    );
}

export default RecordForm;