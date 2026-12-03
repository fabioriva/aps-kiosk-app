import { createContext } from "svelte";

interface WSMessage {
  comm: boolean;
  lang: number;
  page: number;
  card: number;
  uid?: string;
  closeMesg: number;
  errorMesg: number;
  successMesg: number;
}

export interface WSState {
  connected: boolean;
  message: WSMessage | undefined;
}

export const [getWSContext, setWSContext] = createContext<WSState>();
