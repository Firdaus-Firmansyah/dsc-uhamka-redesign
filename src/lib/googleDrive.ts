import { google } from 'googleapis';

const clientId = process.env.GOOGLE_DRIVE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_DRIVE_CLIENT_SECRET;
const refreshToken = process.env.GOOGLE_DRIVE_REFRESH_TOKEN;

export function isDriveConfigured() {
  return Boolean(clientId && clientSecret && refreshToken && process.env.GOOGLE_DRIVE_PUBLIC_FOLDER_ID);
}

const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);

if (refreshToken) {
  oauth2Client.setCredentials({
    refresh_token: refreshToken,
  });
}

export const drive = google.drive({
  version: 'v3',
  auth: oauth2Client,
});
