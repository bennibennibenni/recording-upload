import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import "./App.css";

const MAX_SIZE_MB = 50;
const ACCEPTED_TYPES = "audio/*,video/*";

type IconProps = Readonly<{ className?: string }>;

function MicIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Z" />
      <path d="M6.75 11a.75.75 0 0 1 .75.75V12a4.5 4.5 0 1 0 9 0v-.25a.75.75 0 0 1 1.5 0V12a6 6 0 0 1-5.25 5.96V20h2a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1 0-1.5h2v-2.04A6 6 0 0 1 6 12v-.25a.75.75 0 0 1 .75-.75Z" />
    </svg>
  );
}

function FolderIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.75 6.5A2.25 2.25 0 0 1 6 4.25h4.44c.6 0 1.17.24 1.59.66l.84.84c.14.14.33.22.53.22H18a2.25 2.25 0 0 1 2.25 2.25v7.5A2.25 2.25 0 0 1 18 17.99H6A2.25 2.25 0 0 1 3.75 15.75v-9.25Zm1.5 1.5v7.75c0 .41.34.75.75.75h12c.41 0 .75-.34.75-.75V8.5c0-.41-.34-.75-.75-.75h-5.32a2.25 2.25 0 0 1-1.59-.66l-.84-.84a.75.75 0 0 0-.53-.22H6a.75.75 0 0 0-.75.75Z" />
    </svg>
  );
}

function CloudUploadIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.5 18.25h9a4.75 4.75 0 0 0 .82-9.43 6.24 6.24 0 0 0-12.23-.07A4.25 4.25 0 0 0 7.5 18.25Zm0-1.5a2.75 2.75 0 0 1-.5-5.46.75.75 0 0 0 .61-.55 4.74 4.74 0 0 1 9.32 0 .75.75 0 0 0 .67.58 3.25 3.25 0 0 1-.58 6.48h-9.5Z" />
      <path d="M12 9.5a.75.75 0 0 1 .75.75v4.19l1.72-1.72a.75.75 0 0 1 1.06 1.06l-3.01 3.01a.75.75 0 0 1-1.06 0l-3.01-3.01a.75.75 0 1 1 1.06-1.06l1.72 1.72v-4.19A.75.75 0 0 1 12 9.5Z" />
    </svg>
  );
}

function FileIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M5.75 9.75a.75.75 0 0 1 .75-.75H9l3.25-2.73a.75.75 0 0 1 1.25.58v9.32a.75.75 0 0 1-1.25.58L9 14.02H6.5a.75.75 0 0 1-.75-.75V9.75Z" />
      <path d="M15.5 8.35a.75.75 0 0 1 1.06-.05 5.24 5.24 0 0 1 0 7.4.75.75 0 1 1-1.11-1.01 3.74 3.74 0 0 0 0-5.36.75.75 0 0 1 .05-1.04Z" />
      <path d="M17.7 6.3a.75.75 0 0 1 1.06-.03 8.13 8.13 0 0 1 0 11.45.75.75 0 0 1-1.09-1.03 6.63 6.63 0 0 0 0-9.4.75.75 0 0 1 .03-1.04Z" />
    </svg>
  );
}

function CheckIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 2.75a9.25 9.25 0 1 0 9.25 9.25A9.26 9.26 0 0 0 12 2.75Zm0 1.5a7.75 7.75 0 1 1-7.75 7.75A7.76 7.76 0 0 1 12 4.25Z" />
      <path d="M10.3 12.42a.75.75 0 0 1 1.06 0l1.05 1.06 3.24-3.24a.75.75 0 1 1 1.06 1.06l-3.77 3.77a.75.75 0 0 1-1.06 0L10.3 13.48a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

function CloseIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M6.22 6.22a.75.75 0 0 1 1.06 0L12 10.94l4.72-4.72a.75.75 0 1 1 1.06 1.06L13.06 12l4.72 4.72a.75.75 0 1 1-1.06 1.06L12 13.06l-4.72 4.72a.75.75 0 1 1-1.06-1.06L10.94 12 6.22 7.28a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

function WarningIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 3.25a1.08 1.08 0 0 1 .95.56l7.61 13.44a1.1 1.1 0 0 1-.96 1.65H4.4a1.1 1.1 0 0 1-.96-1.65l7.61-13.44a1.08 1.08 0 0 1 .95-.56Zm0 2.39L5.34 17.4h13.32L12 5.64Z" />
      <path d="M12 9.25a.75.75 0 0 1 .75.75v3.25a.75.75 0 0 1-1.5 0V10a.75.75 0 0 1 .75-.75Zm0 6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" />
    </svg>
  );
}

function App() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<{
    tone: "idle" | "info" | "success" | "error";
    message: string;
  }>({
    tone: "idle",
    message: "",
  });
  const [isDragActive, setIsDragActive] = useState(false);

  const maxBytes = MAX_SIZE_MB * 1024 * 1024;

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  };

  const validateFile = (selectedFile: File | null) => {
    if (!selectedFile) return;

    setPreviewFile(selectedFile);

    if (selectedFile.size > maxBytes) {
      setFeedback({ tone: "error", message: `File size exceeds ${MAX_SIZE_MB} MB` });
      setFile(null);
      return;
    }

    setFeedback({ tone: "idle", message: "" });
    setFile(selectedFile);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    validateFile(e.target.files?.[0] ?? null);
  };

  const openPicker = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreviewFile(null);
    setFeedback({ tone: "idle", message: "" });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDismissError = () => {
    setFeedback({ tone: "idle", message: "" });
  };

  const handleDrop = (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragActive(false);
    validateFile(e.dataTransfer.files?.[0] ?? null);
  };

  const handleUpload = async () => {
    if (!file) return;

    setFeedback({ tone: "info", message: "Uploading recording..." });

    const formData = new FormData();
    formData.append("recording", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status ${response.status}`);
      }

      setFeedback({ tone: "success", message: "Uploaded" });
    } catch {
      setFeedback({
        tone: "error",
        message: "Upload failed. Please try again.",
      });
    }
  };

  const fileLabel = file ? file.name : "meeting-recording.mp3";
  const fileTypeSegment = file?.type.split("/")[1];
  const previewFileTypeSegment = previewFile?.type.split("/")[1];
  let fileTypeLabel = "MP3";

  if (file) {
    fileTypeLabel = fileTypeSegment ? fileTypeSegment.toUpperCase() : "FILE";
  }
  const fileSizeLabel = file ? `${formatFileSize(file.size)} • ${fileTypeLabel}` : "8.45 MB • MP3";
  const errorFileLabel = previewFile?.name ?? "meeting-recording.exe";
  let errorFileTypeLabel = "EXE";

  if (previewFile) {
    errorFileTypeLabel = previewFileTypeSegment
      ? previewFileTypeSegment.toUpperCase()
      : "FILE";
  }

  const errorFileSizeLabel = previewFile
    ? `${formatFileSize(previewFile.size)} • ${errorFileTypeLabel}`
    : "8.45 MB • EXE";
  let errorSubtitle = "Please upload MP3, WAV, MP4, or M4A files.";

  if (feedback.message.includes("File size exceeds")) {
    errorSubtitle = `Please upload a file smaller than ${MAX_SIZE_MB} MB.`;
  } else if (feedback.message.includes("Upload failed")) {
    errorSubtitle = "Please check your connection and try again.";
  }
  const showSuccessCard = file && feedback.tone !== "error";
  const showErrorCard = feedback.tone === "error";

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Uploading Recorder home">
          <span className="brand-mark">
            <MicIcon className="brand-mark-icon" />
          </span>
          <span className="brand-text">Uploading Recorder</span>
        </a>

        <nav className="topnav" aria-label="Primary">
          <a href="#home">Home</a>
          <a href="#about">About</a>
        </nav>

      </header>

      <main className="content" id="home">
        <section className="hero-section">
          <div className="hero-badge" aria-hidden="true">
            <MicIcon className="hero-badge-icon" />
          </div>
          <h1>Upload Your Recording</h1>
          <p>Upload your audio or video recording quickly and securely.</p>
        </section>

        <section className="upload-card">
          <div className="card-header">
            <h2>Upload Recording</h2>
            <p>Select a file from your device to upload</p>
          </div>

          <button
            className={`dropzone ${isDragActive ? "is-active" : ""}`}
            onClick={openPicker}
            type="button"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragActive(true);
            }}
            onDragLeave={() => setIsDragActive(false)}
            onDrop={handleDrop}
          >
            <CloudUploadIcon className="dropzone-icon" />
            <p className="dropzone-title">Drag and drop your file here</p>
            <span className="dropzone-or">or</span>
            <span
              className="choose-button"
            >
              <FolderIcon className="button-icon" />
              <span>Choose File</span>
            </span>

            <input
              ref={fileInputRef}
              className="file-input"
              type="file"
              accept={ACCEPTED_TYPES}
              onChange={handleFileChange}
            />
          </button>

          {showSuccessCard && (
            <div className="selected-file-card selected-file-success" aria-label="Uploaded file details">
              <div className="selected-file-left">
                <span className="file-icon-wrap file-icon-success">
                  <FileIcon className="file-icon" />
                </span>
                <div className="selected-file-meta">
                  <span className="selected-file-name">{fileLabel}</span>
                  <span className="selected-file-size">{fileSizeLabel} • Uploaded</span>
                </div>
              </div>
              <div className="selected-file-actions">
                <span className="selected-file-status selected-file-status-success" aria-hidden="true">
                  <CheckIcon className="status-icon" />
                </span>
                <button
                  type="button"
                  className="selected-file-close"
                  aria-label="Remove selected file"
                  onClick={handleRemoveFile}
                >
                  <CloseIcon className="status-icon" />
                </button>
              </div>
            </div>
          )}

          <p className="support-text">
            Supports MP3, WAV, MP4, M4A and more. Max file size: {MAX_SIZE_MB}MB.
          </p>

          {showErrorCard && (
            <div className="selected-file-card selected-file-error" aria-label="Upload error details">
              <div className="selected-file-left">
                <span className="file-icon-wrap file-icon-error">
                  <FileIcon className="file-icon" />
                </span>
                <div className="selected-file-meta">
                  <span className="selected-file-name">{errorFileLabel}</span>
                  <span className="selected-file-size">{errorFileSizeLabel}</span>
                </div>
              </div>
              <div className="selected-file-error-body" role="alert" aria-live="polite">
                <span className="error-badge">
                  <WarningIcon className="status-icon" />
                </span>
                <div>
                  <div className="selected-file-error-title">{feedback.message}</div>
                  <div className="selected-file-error-subtitle">{errorSubtitle}</div>
                </div>
              </div>
              <div className="selected-file-actions" aria-hidden="true">
                <button
                  type="button"
                  className="selected-file-close"
                  aria-label="Dismiss error"
                  onClick={handleDismissError}
                >
                  <CloseIcon className="status-icon" />
                </button>
              </div>
            </div>
          )}

          <div className="actions">
            <button
              type="button"
              className="submit-button"
              disabled={!file || feedback.tone === "info"}
              onClick={handleUpload}
            >
              {feedback.tone === "info" ? "Uploading..." : "Upload Recording"}
            </button>
          </div>
        </section>
      </main>

      <footer className="footer" id="about">
        © 2026 Uploading Recorder. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
