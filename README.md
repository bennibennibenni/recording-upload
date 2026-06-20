# Recording Upload

Recording Upload is a small React + TypeScript + Vite app for selecting and uploading audio or video recordings.

## What it does

- Drag and drop or browse for a file.
- Validates the selected file against a 50 MB limit.
- Accepts audio and video files such as MP3, WAV, MP4, and M4A.
- Sends the file to `POST /api/upload` as `recording` in a `FormData` payload.

## Requirements

- Node.js 20 or newer.
- A backend endpoint at `/api/upload` that accepts multipart form uploads.

## Development

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` starts the Vite dev server.
- `npm run build` type-checks the project and creates a production build.
- `npm run lint` runs ESLint across the workspace.
- `npm run preview` serves the production build locally.

## Notes

- The UI shows upload success and error states based on the `/api/upload` response.
- If you are connecting this frontend to a different backend route, update the fetch call in [src/App.tsx](src/App.tsx).
