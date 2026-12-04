import { useEffect } from 'react';
export const SITE = 'Kaziranga Flavours';
export const usePageTitle = (title?: string) => {
  useEffect(() => { if (title) document.title = `${title} · ${SITE}`; }, [title]);
};
