export const OWNER_EMAIL = 'areebjalbani6@gmail.com';
const OWNER_CREDENTIAL_KEY = 'hma_owner_credential_v1';

interface StoredOwnerCredential {
  email: string;
  saltHex: string;
  hashHex: string;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await window.crypto.subtle.digest('SHA-256', encoded);
  return bytesToHex(new Uint8Array(digest));
}

export function hasOwnerCredentialConfigured(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(OWNER_CREDENTIAL_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<StoredOwnerCredential>;
    return Boolean(parsed?.email && parsed?.saltHex && parsed?.hashHex);
  } catch {
    return false;
  }
}

export async function setupOwnerPassword(
  emailInput: string,
  password: string,
): Promise<{ ok: boolean; error?: string }> {
  const normalizedEmail = emailInput.trim().toLowerCase();
  if (normalizedEmail !== OWNER_EMAIL) {
    return {
      ok: false,
      error: `Only the store owner (${OWNER_EMAIL}) can set up owner access.`,
    };
  }
  if (password.length < 6) {
    return {
      ok: false,
      error: 'Password must be at least 6 characters long.',
    };
  }
  if (hasOwnerCredentialConfigured()) {
    return {
      ok: false,
      error: 'Owner password is already configured on this browser. Please sign in.',
    };
  }

  const saltBytes = new Uint8Array(16);
  window.crypto.getRandomValues(saltBytes);
  const saltHex = bytesToHex(saltBytes);
  const hashHex = await sha256Hex(`${saltHex}:${normalizedEmail}:${password}`);

  const record: StoredOwnerCredential = {
    email: normalizedEmail,
    saltHex,
    hashHex,
  };
  window.localStorage.setItem(OWNER_CREDENTIAL_KEY, JSON.stringify(record));
  return { ok: true };
}

export async function verifyOwnerLogin(
  emailInput: string,
  password: string,
): Promise<{ ok: boolean; error?: string }> {
  const normalizedEmail = emailInput.trim().toLowerCase();
  if (normalizedEmail !== OWNER_EMAIL) {
    return {
      ok: false,
      error: 'Invalid owner email or password.',
    };
  }

  try {
    const raw = window.localStorage.getItem(OWNER_CREDENTIAL_KEY);
    if (!raw) {
      return {
        ok: false,
        error: 'No owner password is set up yet on this browser.',
      };
    }
    const stored = JSON.parse(raw) as Partial<StoredOwnerCredential>;
    if (!stored.saltHex || !stored.hashHex || stored.email !== normalizedEmail) {
      return { ok: false, error: 'Invalid owner email or password.' };
    }

    const candidateHash = await sha256Hex(`${stored.saltHex}:${normalizedEmail}:${password}`);
    if (candidateHash !== stored.hashHex) {
      return { ok: false, error: 'Invalid owner email or password.' };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: 'Unable to verify owner credentials.' };
  }
}
