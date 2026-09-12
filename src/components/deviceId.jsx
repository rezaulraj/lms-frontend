import FingerprintJS from "@fingerprintjs/fingerprintjs";

const STORAGE_KEY = "lms_trace_device_id";

let cachedDeviceId = null;

export async function getDeviceId() {
  // In-memory cache
  if (cachedDeviceId) {
    return cachedDeviceId;
  }

  // LocalStorage cache
  const savedId = localStorage.getItem(STORAGE_KEY);

  if (savedId) {
    cachedDeviceId = savedId;
    return savedId;
  }

  // Generate fingerprint
  const fp = await FingerprintJS.load();

  const result = await fp.get();

  const deviceId = result.visitorId;

  cachedDeviceId = deviceId;

  localStorage.setItem(STORAGE_KEY, deviceId);

  return deviceId;
}

export function clearDeviceId() {
  cachedDeviceId = null;
  localStorage.removeItem(STORAGE_KEY);
}
