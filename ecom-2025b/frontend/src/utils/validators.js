// Username: 8–15 chars, letters & numbers only
export const isValidUsername = (v) => /^[A-Za-z0-9]{8,15}$/.test(v);

// Password: 8–20 chars, at least one lowercase, uppercase, and digit
export const isValidPassword = (v) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-={}[\]|:;"'<>,.?/~`]{8,20}$/.test(v);

// Generic: 5+ chars for names/addresses, max caps where needed
export const minLen = (v, n=5) => (v?.trim().length ?? 0) >= n;
export const maxLen = (v, n) => (v?.length ?? 0) <= n;

// Product constraints (we’ll reuse later)
export const isValidProductName = (v) => v && v.length >= 10 && v.length <= 20;
export const isPositivePrice = (v) => Number(v) > 0;
