import { mockApi } from "./mock";
import type { Api } from "./types";

// process.env.NEXT_PUBLIC_USE_MOCK === "true" ? mockApi : httpApi
export const api: Api = mockApi;
