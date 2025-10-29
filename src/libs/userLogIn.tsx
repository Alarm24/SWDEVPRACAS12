export type LoginPayload = { email: string; password: string };

async function requestLogin(payload: LoginPayload) {
  const url =
    "https://a08-venue-explorer-backend-3.vercel.app/api/v1/auth/login";

  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!resp.ok) {
    const t = await resp.text();
    throw new Error(`Login failed: ${resp.status} ${t}`);
  }
  return resp.json();
}

export async function userLogIn(payload: LoginPayload) {
  return requestLogin(payload);
}

export default async function userLogInDefault(
  email: string,
  password: string
) {
  return requestLogin({ email, password });
}
