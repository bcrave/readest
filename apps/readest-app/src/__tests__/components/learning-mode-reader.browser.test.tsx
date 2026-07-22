import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { DocumentLoader, type BookDoc } from '@/libs/document';
import { DEFAULT_READSETTINGS, DEFAULT_SYSTEM_SETTINGS } from '@/services/constants';
import { useBookDataStore } from '@/store/bookDataStore';
import { useReaderStore } from '@/store/readerStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useSidebarStore } from '@/store/sidebarStore';
import type { Book, BookFormat } from '@/types/book';

const authState = vi.hoisted(() => ({
  token: 'token' as string | null,
  user: { id: 'allowed-user' } as { id: string } | null,
}));

let eligibilityResponse: { eligible: boolean; code?: string };

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => ({ get: () => null, toString: () => '' }),
}));

vi.mock('@/context/AuthContext', () => ({
  useAuth: () => ({ ...authState, login: vi.fn(), logout: vi.fn(), refresh: vi.fn() }),
  AuthProvider: ({ children }: { children: ReactNode }) => children,
}));

vi.mock('@/context/EnvContext', () => ({
  useEnv: () => ({
    appService: null,
    envConfig: { getAppService: vi.fn() },
  }),
}));

vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => (key: string) => key,
}));

vi.mock('@/services/environment', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/services/environment')>();
  return {
    ...actual,
    isWebAppPlatform: () => true,
    isTauriAppPlatform: () => false,
    getAPIBaseUrl: () => '/api',
  };
});

vi.mock('@/hooks/useLibrary', () => ({ useLibrary: () => ({ libraryLoaded: true }) }));
vi.mock('@/hooks/useTheme', () => ({ useTheme: vi.fn() }));
vi.mock('@/hooks/useScreenWakeLock', () => ({ useScreenWakeLock: vi.fn() }));
vi.mock('@/hooks/useTransferQueue', () => ({ useTransferQueue: vi.fn() }));
vi.mock('@/hooks/useReplicaPull', () => ({ useReplicaPull: vi.fn() }));
vi.mock('@/app/reader/hooks/useBooksManager', () => ({
  default: () => ({ openParallelView: vi.fn() }),
}));
vi.mock('@/app/reader/components/ReaderContent', () => ({ default: () => null }));
vi.mock('@/components/AboutWindow', () => ({
  AboutWindow: () => null,
  setAboutDialogVisible: vi.fn(),
}));
vi.mock('@/components/KeyboardShortcutsHelp', () => ({ KeyboardShortcutsHelp: () => null }));
vi.mock('@/components/UpdaterWindow', () => ({ UpdaterWindow: () => null }));
vi.mock('@/app/reader/components/ProofreadRules', () => ({
  ProofreadRulesManager: () => null,
  setProofreadRulesVisibility: vi.fn(),
}));
vi.mock('@/components/Toast', () => ({ Toast: () => null }));
vi.mock('@/styles/fonts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/styles/fonts')>()),
  mountAdditionalFonts: vi.fn(),
}));
vi.mock('@/utils/open', () => ({ interceptWindowOpen: vi.fn() }));
vi.mock('@/utils/time', () => ({ initDayjs: vi.fn() }));
vi.mock('@/utils/bridge', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/utils/bridge')>()),
  getSysFontsList: vi.fn(),
  setSystemUIVisibility: vi.fn(),
}));

import Reader from '@/app/reader/components/Reader';
import BookMenu from '@/app/reader/components/sidebar/BookMenu';

const EPUB_URL = new URL('../fixtures/data/sample-alice.epub', import.meta.url).href;
const BOOK_KEY = 'alice-reader';
let bookDoc: BookDoc;

beforeAll(async () => {
  const response = await fetch(EPUB_URL);
  const file = new File([await response.arrayBuffer()], 'sample-alice.epub', {
    type: 'application/epub+zip',
  });
  bookDoc = (await new DocumentLoader(file).open()).book;
}, 60_000);

const seedReader = (format: BookFormat = 'EPUB') => {
  const book = {
    hash: 'alice',
    format,
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    createdAt: 1,
    updatedAt: 1,
  } as Book;

  (useSettingsStore.setState as unknown as (state: unknown) => void)({
    settings: {
      ...DEFAULT_SYSTEM_SETTINGS,
      globalReadSettings: DEFAULT_READSETTINGS,
    },
  });
  (useReaderStore.setState as unknown as (state: unknown) => void)({
    bookKeys: [BOOK_KEY],
    hoveredBookKey: '',
    viewStates: { alice: { viewSettings: {} } },
  });
  useSidebarStore.setState({ sideBarBookKey: BOOK_KEY });
  (useBookDataStore.setState as unknown as (state: unknown) => void)({
    booksData: {
      alice: {
        id: 'alice',
        book,
        file: null,
        config: { updatedAt: 1, progress: [3, 10] },
        bookDoc,
        isFixedLayout: false,
      },
    },
  });
};

const renderReaderEntry = () => render(<Reader ids='alice' />);

const openFromBookMenu = async () => {
  render(<BookMenu />);
  fireEvent.click(screen.getByRole('menuitem', { name: 'Learning Mode' }));
};

describe('Learning Mode entry in the real EPUB reader', () => {
  beforeEach(() => {
    eligibilityResponse = { eligible: true };
    authState.token = 'token';
    authState.user = { id: 'allowed-user' };
    bookDoc.metadata.language = 'de';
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
    seedReader();
    renderReaderEntry();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('opens for an allowed German EPUB with a leaf chapter that resolves to the spine', async () => {
    await openFromBookMenu();

    expect(await screen.findByRole('combobox', { name: 'Learning Language' })).toBeTruthy();
  });

  it('shows the server-controlled beta-unavailable state', async () => {
    eligibilityResponse = { eligible: false, code: 'beta_unavailable' };

    await openFromBookMenu();

    expect(
      await screen.findByText('Learning Mode is currently available to a limited beta group.'),
    ).toBeTruthy();
  });

  it('shows the unsupported state without affecting the loaded EPUB reader', async () => {
    seedReader('PDF');

    await openFromBookMenu();

    expect(
      await screen.findByText(
        'Learning Mode requires an EPUB with at least one usable chapter in its table of contents.',
      ),
    ).toBeTruthy();
  });

  it('warns for the real EPUB metadata and allows a German override', async () => {
    bookDoc.metadata.language = 'en';

    await openFromBookMenu();

    expect(
      await screen.findByText('This EPUB does not identify German as its primary language.'),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(await screen.findByRole('combobox', { name: 'Learning Language' })).toBeTruthy();
  });
});
