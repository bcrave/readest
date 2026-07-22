import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_SYSTEM_SETTINGS } from '@/services/constants';
import { useBookDataStore } from '@/store/bookDataStore';
import { useReaderStore } from '@/store/readerStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useSidebarStore } from '@/store/sidebarStore';
import type { Book, BookFormat } from '@/types/book';
import type { BookDoc, TOCItem } from '@/libs/document';

const routerPush = vi.hoisted(() => vi.fn());
const authState = vi.hoisted(() => ({
  token: 'token' as string | null,
  user: { id: 'allowed-user' } as { id: string } | null,
}));
let eligibilityResponse: { eligible: boolean; code?: string };

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: routerPush, replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => ({ get: () => null, toString: () => '' }),
}));

vi.mock('@/context/AuthContext', () => ({
  useAuth: () => ({ ...authState, login: vi.fn(), logout: vi.fn(), refresh: vi.fn() }),
}));

vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => (key: string) => key,
}));

vi.mock('@/services/translators/cache', () => ({
  initCache: vi.fn(),
  loadCacheFromDB: vi.fn(),
  pruneCache: vi.fn(),
}));

vi.mock('@/services/environment', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/services/environment')>();
  return {
    ...actual,
    isWebAppPlatform: () => true,
    getAPIBaseUrl: () => '/api',
    default: {
      getAppService: vi.fn().mockResolvedValue({
        loadSettings: vi.fn().mockResolvedValue({}),
      }),
    },
  };
});

import { EnvProvider } from '@/context/EnvContext';
import { LearningModeManager } from '@/app/reader/components/learning/LearningMode';
import BookMenu from '@/app/reader/components/sidebar/BookMenu';

const leaf = (label = 'Chapter One'): TOCItem => ({
  id: 1,
  label,
  href: 'chapter-1.xhtml',
  index: 0,
});

const makeBook = (format: BookFormat = 'EPUB'): Book => ({
  hash: 'book1',
  format,
  title: 'Test Book',
  author: 'Author',
  createdAt: 1,
  updatedAt: 1,
});

const makeBookDoc = (
  options: { language?: string | string[] | undefined; toc?: TOCItem[] | undefined } = {},
): BookDoc => {
  const language = Object.hasOwn(options, 'language') ? options.language : 'de';
  const toc = Object.hasOwn(options, 'toc') ? options.toc : [leaf()];
  return {
    metadata: { title: 'Test Book', author: 'Author', language },
    rendition: {},
    dir: 'ltr',
    toc,
    sections: [
      {
        id: 'chapter-1.xhtml',
        cfi: 'epubcfi(/6/2)',
        size: 100,
        linear: 'yes',
        createDocument: vi.fn(),
      },
    ],
    splitTOCHref: (href: string) => href.split('#'),
  } as unknown as BookDoc;
};

const setCurrentBook = (
  options: {
    format?: BookFormat;
    language?: string | string[] | undefined;
    toc?: TOCItem[] | undefined;
  } = {},
) => {
  const format = options.format ?? 'EPUB';
  useSidebarStore.setState({ sideBarBookKey: 'book1-reader' });
  (useBookDataStore.setState as unknown as (state: unknown) => void)({
    booksData: {
      book1: {
        id: 'book1',
        book: makeBook(format),
        file: null,
        config: { progress: [7, 20] },
        bookDoc: makeBookDoc(options),
        isFixedLayout: false,
      },
    },
  });
};

const renderReaderEntry = () =>
  render(
    <EnvProvider>
      <BookMenu />
      <LearningModeManager />
    </EnvProvider>,
  );

const openLearningMode = async () => {
  fireEvent.click(screen.getByRole('menuitem', { name: 'Learning Mode' }));
  await act(async () => Promise.resolve());
};

describe('Learning Mode reader entry', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authState.token = 'token';
    authState.user = { id: 'allowed-user' };
    eligibilityResponse = { eligible: true };
    window.history.replaceState({}, '', '/reader/book1');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((input: RequestInfo | URL) => {
        const payload = String(input).includes('/api/learning/eligibility')
          ? eligibilityResponse
          : {};
        return Promise.resolve(
          new Response(JSON.stringify(payload), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      }),
    );
    (useSettingsStore.setState as unknown as (state: unknown) => void)({
      settings: DEFAULT_SYSTEM_SETTINGS,
    });
    (useReaderStore.setState as unknown as (state: unknown) => void)({
      bookKeys: ['book1-reader'],
      viewStates: { book1: { viewSettings: {} } },
    });
    useSidebarStore.setState({ sideBarBookKey: null });
    useBookDataStore.setState({ booksData: {} });
    setCurrentBook();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('offers Learning Mode in the web book menu and sends signed-out learners to sign in', async () => {
    authState.token = null;
    authState.user = null;
    renderReaderEntry();

    await openLearningMode();

    expect(routerPush).toHaveBeenCalledWith('/auth?redirect=%2Freader%2Fbook1');
    expect(screen.queryByRole('dialog', { name: 'Learning Mode' })).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('opens for an allowlisted learner with a supported German EPUB', async () => {
    renderReaderEntry();

    await openLearningMode();

    const dialog = await screen.findByRole('dialog', { name: 'Learning Mode' });
    expect(
      (within(dialog).getByRole('combobox', { name: 'Learning Language' }) as HTMLSelectElement)
        .value,
    ).toBe('de');
    expect(within(dialog).getByRole('option', { name: 'German' })).toBeTruthy();
    expect(fetch).toHaveBeenCalledWith('/api/learning/eligibility', {
      headers: { Authorization: 'Bearer token' },
    });
  });

  it('shows the beta-unavailable state returned by the authenticated server boundary', async () => {
    eligibilityResponse = { eligible: false, code: 'beta_unavailable' };
    renderReaderEntry();

    await openLearningMode();

    expect(
      await screen.findByText('Learning Mode is currently available to a limited beta group.'),
    ).toBeTruthy();
  });

  it.each([
    { label: 'a non-EPUB book', book: { format: 'PDF' as const } },
    { label: 'an EPUB without a table of contents', book: { toc: undefined } },
    {
      label: 'an EPUB without a usable leaf chapter',
      book: { toc: [{ ...leaf('Part One'), href: '', subitems: [] }] },
    },
    {
      label: 'an EPUB whose leaf chapter does not resolve into the book',
      book: { toc: [{ ...leaf('Missing Chapter'), href: 'missing.xhtml' }] },
    },
    {
      label: 'an EPUB whose leaf fragment does not resolve inside its chapter',
      book: { toc: [{ ...leaf('Missing Fragment'), href: 'chapter-1.xhtml#missing' }] },
    },
    {
      label: 'an EPUB whose linked parent has no usable leaf children',
      book: {
        toc: [
          {
            ...leaf('Part One'),
            subitems: [{ ...leaf('Missing Child'), href: 'missing.xhtml' }],
          },
        ],
      },
    },
  ])('shows a clear unsupported state for $label', async ({ book }) => {
    setCurrentBook(book);
    renderReaderEntry();

    await openLearningMode();

    expect(
      await screen.findByText(
        'Learning Mode requires an EPUB with at least one usable chapter in its table of contents.',
      ),
    ).toBeTruthy();
  });

  it.each([
    undefined,
    'en',
  ])('warns about %s language metadata and lets the learner override it', async (language) => {
    setCurrentBook({ language });
    renderReaderEntry();

    await openLearningMode();

    expect(
      await screen.findByText('This EPUB does not identify German as its primary language.'),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(await screen.findByRole('combobox', { name: 'Learning Language' })).toBeTruthy();
  });

  it('leaves ordinary reading progress unchanged when Learning Mode closes', async () => {
    renderReaderEntry();
    const progressBefore = useBookDataStore.getState().getConfig('book1-reader')?.progress;

    await openLearningMode();
    const dialog = await screen.findByRole('dialog', { name: 'Learning Mode' });
    fireEvent.click(within(dialog).getByText('Close'));

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Learning Mode' })).toBeNull();
    });
    expect(useBookDataStore.getState().getConfig('book1-reader')?.progress).toEqual(progressBefore);
  });
});
