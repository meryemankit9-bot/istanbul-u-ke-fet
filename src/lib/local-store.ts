// Geçici hesap ve puan deposu: veriler yalnızca bu tarayıcıda tutulur.
// Gerçek üyelik sistemi bağlandığında bu dosyanın yerini o alacak.
import type { ScoreRecord } from "@/lib/quiz";

export type Account = {
  id: string;
  name: string;
  email: string;
  passHash: string;
  createdAt: string;
};

export type StoreState = {
  users: Account[];
  sessionUserId: string | null;
  scores: ScoreRecord[];
};

export type PendingScore = { score: number; correct: number; total: number; date: string };

const KEY = "istanbulu-kesfet:v1";
const PENDING_KEY = "istanbulu-kesfet:bekleyen-puan";
const EMPTY: StoreState = { users: [], sessionUserId: null, scores: [] };

let state: StoreState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      state = {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        sessionUserId: typeof parsed.sessionUserId === "string" ? parsed.sessionUserId : null,
        scores: Array.isArray(parsed.scores) ? parsed.scores : [],
      };
    }
  } catch {
    state = EMPTY;
  }
}

function commit(next: StoreState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Depolama kapalıysa veriler yalnızca bu oturumda kalır.
  }
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): StoreState {
  load();
  return state;
}

export function getServerSnapshot(): StoreState {
  return EMPTY;
}

async function hash(password: string, email: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${email}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export type AuthResult = { ok: true } | { ok: false; error: string };

export async function signUp(name: string, email: string, password: string): Promise<AuthResult> {
  load();
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = name.trim();
  if (state.users.some((u) => u.email === cleanEmail)) {
    return { ok: false, error: "Bu e-posta adresiyle zaten bir hesap var." };
  }
  const account: Account = {
    id: crypto.randomUUID(),
    name: cleanName,
    email: cleanEmail,
    passHash: await hash(password, cleanEmail),
    createdAt: new Date().toISOString(),
  };
  commit({ ...state, users: [...state.users, account], sessionUserId: account.id });
  claimPendingScore(account.id);
  return { ok: true };
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  load();
  const cleanEmail = email.trim().toLowerCase();
  const user = state.users.find((u) => u.email === cleanEmail);
  if (!user || user.passHash !== (await hash(password, cleanEmail))) {
    return { ok: false, error: "E-posta veya şifre hatalı." };
  }
  commit({ ...state, sessionUserId: user.id });
  claimPendingScore(user.id);
  return { ok: true };
}

export function signOut() {
  load();
  commit({ ...state, sessionUserId: null });
}

export function updateName(userId: string, name: string) {
  load();
  commit({
    ...state,
    users: state.users.map((u) => (u.id === userId ? { ...u, name: name.trim() } : u)),
  });
}

export function addScore(userId: string, entry: PendingScore) {
  load();
  commit({
    ...state,
    scores: [...state.scores, { id: crypto.randomUUID(), userId, ...entry }],
  });
}

export function setPendingScore(entry: PendingScore) {
  try {
    window.sessionStorage.setItem(PENDING_KEY, JSON.stringify(entry));
  } catch {
    // yok sayılır
  }
}

export function hasPendingScore(): boolean {
  try {
    return window.sessionStorage.getItem(PENDING_KEY) !== null;
  } catch {
    return false;
  }
}

function claimPendingScore(userId: string) {
  try {
    const raw = window.sessionStorage.getItem(PENDING_KEY);
    if (!raw) return;
    window.sessionStorage.removeItem(PENDING_KEY);
    const entry = JSON.parse(raw) as PendingScore;
    if (typeof entry.score === "number") addScore(userId, entry);
  } catch {
    // yok sayılır
  }
}
