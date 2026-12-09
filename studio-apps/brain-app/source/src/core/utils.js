
export function uuid() {
  return crypto.randomUUID();
}

export function nowTs() {
  return Date.now();
}

export function prettyTs(ts) {
  try {
    return new Date(ts).toLocaleString();
  } catch {
    return '' + ts;
  }
}

