import { config } from "../config";

type ApiDef = { path: string; method: string };

function buildUrl(path: string): string {
  const base = config.baseUrl.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export async function request<T>(
  def: ApiDef,
  options?: {
    body?: object;
    headers?: Record<string, string>;
    token?: string;
  }
): Promise<T> {
  const url = buildUrl(def.path);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options?.headers,
  };
  if (options?.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const init: RequestInit = {
    method: def.method,
    headers,
  };
  if (options?.body && def.method !== "GET") {
    init.body = JSON.stringify(options.body);
  }

  const res = await fetch(url, init);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.message ?? data?.error ?? `Request failed (${res.status})`;
    throw new Error(msg);
  }

  return data as T;
}
