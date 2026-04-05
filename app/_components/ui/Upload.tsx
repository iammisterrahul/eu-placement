"use client"

import { useState } from "react";

type UploadProps = {
    name?: string;
    accept?: string;
};

const Upload = ({ name = "resume", accept = ".pdf,.doc,.docx" }: UploadProps) => {
    const [fileName, setFileName] = useState("");
    return (
        <div className="flex items-center gap-4">
            <label className="cursor-pointer rounded-[26px] bg-white border border-primary h-10 lg:h-12.5 px-3 lg:px-4 py-3.5 flex items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 0C5.3726 0 0 5.3726 0 12C0 18.6274 5.3726 24 12 24C18.6274 24 24 18.6274 24 12C23.9976 5.3736 18.6264 0.0024 12 0ZM18.152 12.92L13.416 17.648C11.4396 19.615 8.24295 19.6073 6.276 17.6309C4.3142 15.6597 4.31595 12.4731 6.28 10.504L11.712 5.072C11.9781 4.8025 12.4122 4.79965 12.6817 5.0657C12.6838 5.0678 12.6859 5.0699 12.688 5.072C12.952 5.3438 12.952 5.7762 12.688 6.048L7.256 11.48C5.824 12.9145 5.824 15.2376 7.256 16.672C8.68085 18.1058 10.9982 18.113 12.4319 16.6881C12.4373 16.6828 12.4427 16.6774 12.448 16.672L17.176 11.944C18.042 11.078 18.042 9.674 17.176 8.808C16.31 7.942 14.906 7.942 14.04 8.808L9.824 13.024C9.52575 13.3223 9.52575 13.8058 9.824 14.104C10.1223 14.4023 10.6058 14.4023 10.904 14.104L14.488 10.512C14.7598 10.248 15.1923 10.248 15.464 10.512C15.7335 10.7781 15.7364 11.2122 15.4703 11.4817C15.4682 11.4838 15.4662 11.4859 15.464 11.488L11.88 15.08C11.0428 15.9173 9.68525 15.9173 8.848 15.08C8.01075 14.2428 8.01075 12.8853 8.848 12.048L13.064 7.832C14.469 6.427 16.747 6.427 18.152 7.832C19.557 9.237 19.557 11.515 18.152 12.92Z" fill="#566BFC" />
                </svg>
                <span className="pl-2.5 text-foreground text-[14px] lg:text-base font-normal">
                    Upload file
                </span>
                <input
                    type="file"
                    name={name}
                    accept={accept}
                    className="hidden outline-primary"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        setFileName(file ? file.name : "");
                    }}
                />
            </label>
            <p className="text-foreground font-normal text-[14px] lg:text-base">{fileName ? fileName : "No file uploaded"}</p>
        </div>

    )
}

export default Upload