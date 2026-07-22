'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import Dialog from '@/components/Dialog';
import { useAuth } from '@/context/AuthContext';
import { useTranslation } from '@/hooks/useTranslation';
import type { BookDoc, TOCItem } from '@/libs/document';
import { getAPIBaseUrl } from '@/services/environment';
import { useBookDataStore } from '@/store/bookDataStore';
import { eventDispatcher } from '@/utils/event';
import { getPrimaryLanguage } from '@/utils/book';
import { navigateToLogin } from '@/utils/nav';

type EntryState = 'closed' | 'loading' | 'unavailable' | 'unsupported' | 'warning' | 'ready';

type EligibilityResponse = {
  eligible: boolean;
  code?: 'not_authenticated' | 'beta_unavailable';
};

const hasUsableLeafChapter = async (
  bookDoc: BookDoc,
  items: TOCItem[] | undefined,
): Promise<boolean> => {
  for (const item of items ?? []) {
    if (item.subitems?.length) {
      if (await hasUsableLeafChapter(bookDoc, item.subitems)) return true;
      continue;
    }
    if (!item.href.trim()) continue;

    const [sectionId, fragmentId] = bookDoc.splitTOCHref(item.href);
    const section = bookDoc.sections.find(
      (section) => section.id === sectionId || section.href === sectionId,
    );
    if (!section) continue;
    if (fragmentId === undefined || fragmentId === '') return true;

    try {
      const doc = await section.createDocument();
      const id = String(fragmentId);
      if (doc.getElementById(id) ?? doc.querySelector(`[name="${CSS.escape(id)}"]`)) return true;
    } catch {
      // A chapter that cannot resolve its requested fragment is not usable.
    }
  }

  return false;
};

const identifiesGermanAsPrimaryLanguage = (language: string | string[] | undefined): boolean => {
  const primaryLanguage = Array.isArray(language) ? language[0] : language;
  return !!primaryLanguage && getPrimaryLanguage(primaryLanguage) === 'de';
};

export const LearningModeManager = () => {
  const _ = useTranslation();
  const router = useRouter();
  const { token, user } = useAuth();
  const { getBookData } = useBookDataStore();
  const [entryState, setEntryState] = useState<EntryState>('closed');

  const close = useCallback(() => {
    setEntryState('closed');
  }, []);

  const open = useCallback(
    async (event: CustomEvent) => {
      const requestedBookKey = event.detail?.bookKey;
      if (typeof requestedBookKey !== 'string') return;

      if (!user || !token) {
        navigateToLogin(router);
        return;
      }

      setEntryState('loading');

      try {
        const response = await fetch(`${getAPIBaseUrl()}/learning/eligibility`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.status === 401) {
          close();
          navigateToLogin(router);
          return;
        }

        const eligibility = (await response.json()) as EligibilityResponse;
        if (!response.ok || !eligibility.eligible) {
          setEntryState('unavailable');
          return;
        }

        const bookData = getBookData(requestedBookKey);
        const bookDoc = bookData?.bookDoc;
        if (
          bookData?.book?.format !== 'EPUB' ||
          !bookDoc ||
          !(await hasUsableLeafChapter(bookDoc, bookDoc.toc))
        ) {
          setEntryState('unsupported');
          return;
        }

        setEntryState(
          identifiesGermanAsPrimaryLanguage(bookDoc.metadata.language) ? 'ready' : 'warning',
        );
      } catch {
        setEntryState('unavailable');
      }
    },
    [close, getBookData, router, token, user],
  );

  useEffect(() => {
    eventDispatcher.on('open-learning-mode', open);
    return () => eventDispatcher.off('open-learning-mode', open);
  }, [open]);

  return (
    <Dialog
      id='learning-mode-dialog'
      isOpen={entryState !== 'closed'}
      title={_('Learning Mode')}
      boxClassName='sm:h-auto sm:min-h-80'
      contentClassName='flex flex-col justify-center'
      onClose={close}
    >
      <div className='flex min-h-52 flex-col items-center justify-center gap-5 py-6 text-center'>
        {entryState === 'loading' && <p role='status'>{_('Loading...')}</p>}

        {entryState === 'unavailable' && (
          <p>{_('Learning Mode is currently available to a limited beta group.')}</p>
        )}

        {entryState === 'unsupported' && (
          <p>
            {_(
              'Learning Mode requires an EPUB with at least one usable chapter in its table of contents.',
            )}
          </p>
        )}

        {entryState === 'warning' && (
          <>
            <p>{_('This EPUB does not identify German as its primary language.')}</p>
            <button
              type='button'
              className='btn btn-primary eink-bordered'
              onClick={() => setEntryState('ready')}
            >
              {_('Continue')}
            </button>
          </>
        )}

        {entryState === 'ready' && (
          <>
            <label className='form-control w-full max-w-xs text-start'>
              <span className='label-text mb-2'>{_('Learning Language')}</span>
              <select
                aria-label={_('Learning Language')}
                className='select select-bordered eink-bordered w-full'
                value='de'
                disabled
              >
                <option value='de'>{_('German')}</option>
              </select>
            </label>
            <button type='button' className='btn btn-ghost eink-bordered' onClick={close}>
              {_('Close')}
            </button>
          </>
        )}
      </div>
    </Dialog>
  );
};
