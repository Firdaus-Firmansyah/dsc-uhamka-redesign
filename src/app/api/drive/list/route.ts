// src/app/api/drive/list/route.ts
import { json, rateLimit } from '@/lib/api';
import { drive, isDriveConfigured } from '@/lib/googleDrive';
import type { NextRequest } from 'next/server';

export const maxDuration = 30; // seconds

const FOLDER_ID_PATTERN = /^[a-zA-Z0-9_-]{10,80}$/;

export async function GET(request: NextRequest) {
  // Rate limit: 30 requests per minute per IP
  const blocked = await rateLimit(request, 'drive', 30);
  if (blocked) return blocked;

  const folderId = process.env.GOOGLE_DRIVE_PUBLIC_FOLDER_ID;
  if (!isDriveConfigured() || !folderId || !FOLDER_ID_PATTERN.test(folderId)) {
    return json({ error: 'Drive archive listing is not enabled.' }, 503);
  }

  try {
    const res = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      pageSize: 20,
      fields: 'files(id,name,mimeType,webViewLink,iconLink)',
    });
    const files = res.data.files ?? [];
    return json({ files }, 200);
  } catch {
    return json({ error: 'Failed to fetch files from Google Drive.' }, 502);
  }
}
