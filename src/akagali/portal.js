import { createContext, useContext } from 'react';

/** Shared by every portal page: the Umudugudu of the leader's Akagali (for filters), the unread count and its refresher. */
export const PortalCtx = createContext({ structure: { akagali: [], villages: [] }, unread: 0, refreshUnread: () => {} });
export const usePortal = () => useContext(PortalCtx);
