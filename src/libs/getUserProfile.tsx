export async function getUserProfile(accessToken: string) {
  const url =
    process.env.NEXT_PUBLIC_BACKEND_ME_URL ??
    "https://a08-venue-explorer-backend-3.vercel.app/api/v1/auth/me";
  const resp = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });
  if (!resp.ok) {
    const t = await resp.text();
    throw new Error(`Get profile failed: ${resp.status} ${t}`);
  }
  return resp.json();
}

export default async function getUserProfileDefault(accessToken: string) {
  return getUserProfile(accessToken);
}
