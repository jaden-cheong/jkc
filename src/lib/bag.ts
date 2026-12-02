"use client";

import { useSyncExternalStore } from "react";

// The bag holds one thing: a request for Jaden's résumé, plus the projects
// the visitor added it from (so the email can mention them). It lives in
// this browser only; nothing is sent anywhere until the visitor sends the
// email themselves.

export type Bag = { resume: boolean; from: string[] };

const KEY = "jkc-bag";
const EVENT = "jkc-bag-change";
const EMPTY: Bag = { resume: false, from: [] };
let cache: { raw: string | null; bag: Bag } = { raw: null, bag: EMPTY };

function read(): Bag {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    // Storage can be blocked (private mode); the bag just starts empty.
  }
  if (raw === cache.raw) return cache.bag;
  let bag = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed.resume === "boolean" && Array.isArray(parsed.from)) bag = parsed;
  } catch {}
  cache = { raw, bag };
  return bag;
}

function write(bag: Bag) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(bag));
  } catch {}
  cache = { raw: JSON.stringify(bag), bag };
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useBag(): Bag {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addResume(fromSlug?: string) {
  const bag = read();
  const from = fromSlug && !bag.from.includes(fromSlug) ? [...bag.from, fromSlug] : bag.from;
  write({ resume: true, from });
}

export function removeFrom(slug: string) {
  const bag = read();
  write({ ...bag, from: bag.from.filter((s) => s !== slug) });
}

export function emptyBag() {
  write(EMPTY);
}
