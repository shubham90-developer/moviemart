"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";

const DEFAULT_SUGGESTIONS = [
  "Jailer 2",
  "Hindi movies",
  "Action thrillers",
  "Comedy shows",
  "Navratri events",
  "Fashion shows",
  "Stand-up comedy",
];

// Typing speed, delete speed, pause on a full word, pause between words (ms).
const TYPE_MS = 80;
const DELETE_MS = 35;
const HOLD_MS = 1500;
const GAP_MS = 300;

/* -------------------------------------------------------------------------- */
/*  Typewriter hook                                                           */
/* -------------------------------------------------------------------------- */

// Types each phrase, holds it, deletes it, then moves to the next, forever.
const useTypewriter = (phrases: string[], enabled: boolean) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled || phrases.length === 0) return;

    const current = phrases[index % phrases.length];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      // Finished typing: hold, then start deleting.
      timer = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && text === "") {
      // Finished deleting: move to the next phrase.
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, GAP_MS);
    } else {
      timer = setTimeout(
        () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? DELETE_MS : TYPE_MS,
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, enabled]);

  return text;
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

interface TopSearchInputProps {
  /** Words that are typed out in the placeholder, one after another. */
  suggestions?: string[];
  /** Static text before the animated word. */
  prefix?: string;
  defaultValue?: string;
  /** Called on every keystroke. */
  onChange?: (value: string) => void;
  /** Called when the user presses Enter or the Search button. */
  onSearch?: (value: string) => void;
}

const TopSearchInput = ({
  suggestions = DEFAULT_SUGGESTIONS,
  prefix = "Search ",
  defaultValue = "",
  onChange,
  onSearch,
}: TopSearchInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect "reduce motion": show a static placeholder instead of animating.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  // Only animate while the box is empty (the placeholder isn't visible otherwise).
  const typed = useTypewriter(suggestions, !value && !reducedMotion);
  const placeholder = prefix + (reducedMotion ? (suggestions[0] ?? "") : typed);

  // Press "/" anywhere on the page to jump to the search box.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleChange = (next: string) => {
    setValue(next);
    onChange?.(next);
  };

  const handleClear = () => {
    handleChange("");
    inputRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch?.(value.trim());
  };

  return (
    <section className="theme-color pt-30 md:py-10">
      <div className="mx-auto max-w-8xl px-2 pb-2 sm:px-6 md:pb-4 lg:pl-25">
        <form
          role="search"
          onSubmit={handleSubmit}
          className="group relative flex items-center gap-2 rounded-2xl bg-white/4 p-1.5 backdrop-blur-xl transition-all duration-300 focus-within:bg-white/6 focus-within:shadow-[0_8px_30px_rgba(240,152,62,0.25)] md:p-2
    before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:p-px before:content-['']
    before:bg-linear-to-r before:from-[#6B2D5C] before:to-[#F0983E]
    before:mask-[linear-gradient(#000,#000),linear-gradient(#000,#000)]
    before:[mask-clip:content-box,border-box]
    before:mask-exclude"
        >
          {/* Search icon */}
          <HiMagnifyingGlass
            aria-hidden="true"
            size={20}
            className="ml-2.5 shrink-0 text-white/40 transition-colors duration-300 group-focus-within:text-fuchsia-400 md:ml-3"
          />

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            aria-label="Search"
            enterKeyHint="search"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white placeholder:text-white/35 outline-none md:py-2.5 md:text-base"
          />

          {/* Clear button */}
          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            >
              <HiXMark size={18} />
            </button>
          )}

          {/* Shortcut hint: desktop only, hidden while typing */}
          {!value && (
            <kbd
              aria-hidden="true"
              className="mr-1 hidden shrink-0 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-white/40 md:block"
            >
              /
            </kbd>
          )}
        </form>
      </div>
    </section>
  );
};

export default TopSearchInput;
