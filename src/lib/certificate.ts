export interface CertificateData {
  name: string;
  completedAt: string;
  totalScore: number;
  totalQuestions: number;
  certId: string;
}

export function generateCertId(name: string, completedAt: string): string {
  const raw = `${name}-${completedAt}-thomas-sander-learning`;
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    const char = raw.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  const base = Math.abs(hash).toString(36).toUpperCase().padStart(8, "0");
  return `TSL-${base.slice(0, 4)}-${base.slice(4, 8)}`;
}

export function encodeCertificate(data: CertificateData): string {
  return btoa(encodeURIComponent(JSON.stringify(data)));
}

export function decodeCertificate(encoded: string): CertificateData | null {
  try {
    return JSON.parse(decodeURIComponent(atob(encoded)));
  } catch {
    return null;
  }
}
