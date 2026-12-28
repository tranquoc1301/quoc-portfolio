"use client";

import {
  ArrowRight,
  Briefcase,
  Folder,
  GraduationCap,
  Mail,
  Menu,
  User,
  Wrench,
  X,
} from "lucide-react";
import { m } from "motion/react";
import Link from "next/link";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { MotionProvider } from "@/components/motion-provider";
import {
  DropdownMenu,
  DropdownMenuLinkItem,
  DropdownMenuPanel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const icons = {
  about: User,
  projects: Folder,
  experience: Briefcase,
  skills: Wrench,
  education: GraduationCap,
  contact: Mail,
};

export type NavId = keyof typeof icons;

type Section = Exclude<NavId, "experience">;
const ActiveSection = createContext<Section | null>(null);

export function useActiveSection() {
  return useContext(ActiveSection);
}

/** Header links that mark the section currently being read. A panel under the header below `lg`. */
export function SectionNav({
  label,
  items,
  current,
  children,
}: {
  label: string;
  items: { id: NavId; title: string; href: string }[];
  /** Set on a standalone page, where scrolling does not change the mark. */
  current?: NavId;
  children: React.ReactNode;
}) {
  // Share the reading position with the language selector.
  const [active, setActive] = useState<Section | null>(null);
  useEffect(() => {
    if (current) return;
    const sections = items.map(({ id }) => id).filter((id) => id !== "experience");

    const update = () => {
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      // The last section whose top has passed the upper third of the screen.
      const passed = sections.filter((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= innerHeight / 3;
      });
      setActive(scrollY <= 0 ? null : (atBottom ? sections : passed).at(-1) ?? null);
    };
    // Use a valid anchor until the first layout measurement. Once measured,
    // the visible section wins even if the visitor left the hash unchanged.
    const hash = window.location.hash.slice(1);
    const initial = sections.find((id) => id === hash);
    if (initial) {
      queueMicrotask(() => setActive(initial));
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      observer.disconnect();
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items, current]);

  // Unique per header: Next.js keeps the previous page mounted but hidden.
  const pillId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  // Set while a menu opened from the keyboard has not focused an item yet.
  const openedByKey = useRef(false);

  const marked = current ?? active;
  // A bare hash stays a native link; other pages navigate on the client.
  const anchor = (href: string) => (href.startsWith("#") ? "a" : Link);
  // From the home page, a link that goes to another page instead of scrolling.
  const leaves = (href: string) => !current && !href.startsWith("#");
  const mark = (id: NavId) => (marked === id ? "true" : undefined);

  return (
    <>
      <nav aria-label={label} className="hidden lg:ml-auto lg:block">
        <MotionProvider>
          {/* layoutRoot: the header is sticky, so page scroll must not move the pill. */}
          <m.ul layoutRoot className="flex gap-1">
            {items.map(({ id, title, href }) => {
              const Anchor = anchor(href);
              return (
                <li key={id}>
                  <Anchor
                    href={href}
                    aria-current={mark(id)}
                    className="relative isolate flex items-center gap-1 rounded-full px-3 min-h-11 text-sm font-medium whitespace-nowrap text-muted transition-[color,background-color] duration-150 hover:text-fg active:bg-accent/15 aria-current:text-accent"
                  >
                    {marked === id && (
                      <m.span
                        aria-hidden
                        layoutId={pillId}
                        // Inline, so the corners stay round while it stretches.
                        style={{ borderRadius: 9999 }}
                        className="absolute inset-0 -z-10 bg-accent/10"
                      />
                    )}
                    {title}
                    {leaves(href) && (
                      <ArrowRight aria-hidden className="size-3.5 shrink-0" />
                    )}
                  </Anchor>
                </li>
              );
            })}
          </m.ul>
        </MotionProvider>
      </nav>
      <ActiveSection value={active}>{children}</ActiveSection>
      <DropdownMenu
        modal={false}
        onOpenChange={(open, { event }) => {
          // Enter and Space reach the trigger as a click with no pointer (detail 0).
          openedByKey.current =
            open &&
            (event instanceof KeyboardEvent ||
              (event instanceof MouseEvent && event.detail === 0));
        }}
      >
        <DropdownMenuTrigger
          ref={trigger}
          data-slot="section-nav-trigger"
          aria-label={label}
          title={label}
          className="group size-11 lg:hidden"
        >
          <Menu aria-hidden className="size-5 group-data-popup-open:hidden" />
          <X aria-hidden className="hidden size-5 group-data-popup-open:block" />
        </DropdownMenuTrigger>
        <DropdownMenuPanel
          anchor={() => trigger.current?.closest("header") ?? null}
          // Base UI starts on the first item; start on the current one instead.
          onFocus={({ target, currentTarget }) => {
            if (!openedByKey.current || target === currentTarget) return;
            openedByKey.current = false;
            currentTarget.querySelector<HTMLElement>("[aria-current]")?.focus();
          }}
        >
          {items.map(({ id, title, href }) => {
            const Anchor = anchor(href);
            const Icon = icons[id];
            return (
              <DropdownMenuLinkItem
                key={id}
                render={<Anchor href={href} />}
                aria-current={mark(id)}
                closeOnClick
                // The ring sits inside, so it does not cover the items next to it.
                className="min-h-13 gap-3 text-base font-medium -outline-offset-2! aria-current:bg-accent/10 aria-current:text-accent aria-current:data-highlighted:bg-accent/15"
              >
                <Icon aria-hidden className="size-5 shrink-0" />
                {title}
                {leaves(href) && (
                  <ArrowRight aria-hidden className="ml-auto size-4 shrink-0" />
                )}
              </DropdownMenuLinkItem>
            );
          })}
        </DropdownMenuPanel>
      </DropdownMenu>
    </>
  );
}
