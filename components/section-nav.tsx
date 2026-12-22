"use client";

import {
  Briefcase,
  Folder,
  Mail,
  Menu,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const icons: Record<string, LucideIcon> = {
  projects: Folder,
  experience: Briefcase,
  about: User,
  skills: Wrench,
  contact: Mail,
};

/** Header links that mark the section currently being read. A dropdown on phones. */
export function SectionNav({
  label,
  items,
  current,
}: {
  label: string;
  items: { id: string; title: string; href: string }[];
  /** Set on a standalone page, where scrolling does not change the mark. */
  current?: string;
}) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    if (current) return;
    const update = () => {
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      // The last section whose top has passed the upper third of the screen.
      const passed = items.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= innerHeight / 3;
      });
      // Links to other pages have no element here, so they never match.
      setActive((atBottom ? items.at(-1) : passed.at(-1))?.id);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items, current]);

  const marked = current ?? active;
  // A bare hash stays a native link; other pages navigate on the client.
  const anchor = (href: string) => (href.startsWith("#") ? "a" : Link);
  const mark = (id: string) => (marked === id ? "true" : undefined);
  const highlight = "aria-current:bg-accent aria-current:text-on-accent";

  return (
    <>
      <nav aria-label={label} className="hidden md:block">
        <ul className="flex gap-1">
          {items.map(({ id, title, href }) => {
            const Anchor = anchor(href);
            return (
              <li key={id}>
                <Anchor
                  href={href}
                  aria-current={mark(id)}
                  className={`block rounded-full px-3 py-1.5 text-sm font-medium text-muted hover:text-fg ${highlight}`}
                >
                  {title}
                </Anchor>
              </li>
            );
          })}
        </ul>
      </nav>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger aria-label={label} title={label} className="md:hidden">
          <Menu aria-hidden className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {items.map(({ id, title, href }) => {
            const Anchor = anchor(href);
            const Icon = icons[id];
            return (
              <DropdownMenuLinkItem
                key={id}
                render={<Anchor href={href} />}
                aria-current={mark(id)}
                closeOnClick
                // The current item keeps its fill while highlighted, or its text is lost.
                className={`min-h-11 font-medium ${highlight} aria-current:data-highlighted:bg-accent`}
              >
                <Icon aria-hidden className="size-4 shrink-0" />
                {title}
              </DropdownMenuLinkItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
