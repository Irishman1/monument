import type { Locale } from "./config";
import ru from "./dictionaries/ru";
import ua from "./dictionaries/ua";

const dictionaries = { ru, ua };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
