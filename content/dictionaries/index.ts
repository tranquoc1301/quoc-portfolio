import type { Locale } from "../i18n";
import { en, type Dictionary } from "./en";
import { ja } from "./ja";
import { vi } from "./vi";

export const dictionaries: Record<Locale, Dictionary> = { en, vi, ja };
