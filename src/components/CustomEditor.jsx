import React from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import http from "../utils/http";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

/** Reject unexpected or potentially dangerous schemes (e.g., `javascript:`, `data:`) in uploaded media URLs. */
const isSafeMediaUrl = (url) =>
  typeof url === "string" &&
  (url.startsWith("https://") ||
    url.startsWith("http://") ||
    (url.startsWith("/") && !url.startsWith("//")));

/** CKEditor file repository adapter enforcing MIME type/size limits and safe URL checks. */
class UploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then(
      (file) =>
        new Promise((resolve, reject) => {
          if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
            reject(new Error("Unsupported image type. Allowed: JPEG, PNG, GIF, WEBP."));
            return;
          }

          if (file.size > MAX_UPLOAD_BYTES) {
            reject(new Error("Image size must be 5 MB or less."));
            return;
          }

          const formData = new FormData();
          formData.append("image", file);

          http
            .post("editor/upload", formData, {
              headers: { "Content-Type": "multipart/form-data" },
            })
            .then((res) => {
              const imageUrl = res?.data?.data?.url || res?.data?.url;

              if (!imageUrl || !isSafeMediaUrl(imageUrl)) {
                reject(
                  new Error(
                    res?.data?.message || "Invalid or missing upload URL"
                  )
                );
                return;
              }

              resolve({ default: imageUrl });
            })
            .catch((err) => {
              reject(err);
            });
        })
    );
  }

  abort() {}
}

function CustomUploadPlugin(editor) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
    return new UploadAdapter(loader);
  };
}

/** Rich-text editor wrapper wired with server image upload validation. */
const CustomEditor = ({ value, onChange }) => {
  return (
    <CKEditor
      editor={ClassicEditor}
      data={value}
      config={{
        extraPlugins: [CustomUploadPlugin],
      }}
      onChange={(event, editor) => {
        const data = editor.getData();
        onChange(data);
      }}
    />
  );
};

export default CustomEditor;
