import { useEffect } from 'react';
import { APP_NAME } from '@/config/app';

/**
 * Sets the document title to the provided title followed by the app name.
 * If no title is provided, it defaults to the app name
 */
export const useDocumentTitle = title => {
  useEffect(() => {
    const trimmedTitle = title?.trim();
    document.title = trimmedTitle ? `${trimmedTitle} | ${APP_NAME}` : APP_NAME;
  }, [title]);
};
