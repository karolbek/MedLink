import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  SEED_DOCTORS,
  SEED_HOSPITALS,
  SEED_MEDICATIONS,
  SEED_PHARMACIES,
  SEED_REVIEWS,
  SEED_SERVICES,
} from './seedData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

type Row = Record<string, unknown>;

const LOCAL_TABLES: Record<string, Row[]> = {
  pharmacies: SEED_PHARMACIES as unknown as Row[],
  medications: SEED_MEDICATIONS as unknown as Row[],
  hospitals: SEED_HOSPITALS as unknown as Row[],
  hospital_services: SEED_SERVICES as unknown as Row[],
  doctors: SEED_DOCTORS as unknown as Row[],
  hospital_reviews: SEED_REVIEWS as unknown as Row[],
  bookings: [],
};

const BOOKINGS_KEY = 'medlink-local-bookings';

function loadBookings(): Row[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? (JSON.parse(raw) as Row[]) : [];
  } catch {
    return [];
  }
}

function saveBooking(row: Row) {
  const existing = loadBookings();
  existing.push({ ...row, created_at: new Date().toISOString() });
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
}

interface QueryResult {
  data: unknown;
  error: null | { message: string };
}

function createLocalQuery(table: string) {
  let rows = [...(table === 'bookings' ? loadBookings() : LOCAL_TABLES[table] ?? [])];
  let single = false;

  const builder = {
    select(_columns?: string) {
      return builder;
    },
    eq(column: string, value: unknown) {
      rows = rows.filter((r) => r[column] === value);
      return builder;
    },
    ilike(column: string, pattern: string) {
      const needle = pattern.replace(/%/g, '').toLowerCase();
      rows = rows.filter((r) => String(r[column] ?? '').toLowerCase().includes(needle));
      return builder;
    },
    order(column: string, options?: { ascending?: boolean }) {
      const asc = options?.ascending !== false;
      rows.sort((a, b) => {
        const av = a[column];
        const bv = b[column];
        if (typeof av === 'number' && typeof bv === 'number') {
          return asc ? av - bv : bv - av;
        }
        return asc
          ? String(av ?? '').localeCompare(String(bv ?? ''))
          : String(bv ?? '').localeCompare(String(av ?? ''));
      });
      return builder;
    },
    limit(count: number) {
      rows = rows.slice(0, count);
      return builder;
    },
    maybeSingle() {
      single = true;
      return builder;
    },
    insert(payload: Row | Row[]): Promise<QueryResult> {
      const items = Array.isArray(payload) ? payload : [payload];
      if (table === 'bookings') {
        items.forEach(saveBooking);
      }
      return Promise.resolve({ data: items, error: null });
    },
    then<TResult1 = QueryResult, TResult2 = never>(
      onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
      onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
    ): Promise<TResult1 | TResult2> {
      const result: QueryResult = {
        data: single ? (rows[0] ?? null) : rows,
        error: null,
      };
      return Promise.resolve(result).then(onfulfilled, onrejected);
    },
  };

  return builder;
}

export const isUsingLocalData = !supabaseUrl || !supabaseAnonKey;

export const supabase: SupabaseClient =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : ({
        from: (table: string) => createLocalQuery(table),
      } as unknown as SupabaseClient);
