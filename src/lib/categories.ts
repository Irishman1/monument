export type CategoryId =
  | "single"
  | "double"
  | "memorial-complex"
  | "military"
  | "cremation"
  | "landscaping"
  | "art"
  | "children"
  | "premium";

export interface CategoryDef {
  id: CategoryId;
  slug: { ru: string; ua: string };
  name: { ru: string; ua: string };
  description: { ru: string; ua: string };
  image: string;
}

export const categories: CategoryDef[] = [
  {
    id: "single",
    slug: { ru: "odinochnye-pamyatniki", ua: "odynarni-pamyatnyky" },
    name: { ru: "Одинарные памятники", ua: "Одинарні пам'ятники" },
    description: {
      ru: "Классические вертикальные и горизонтальные стелы для одного захоронения.",
      ua: "Класичні вертикальні та горизонтальні стели для одного поховання.",
    },
    image: "px-single",
  },
  {
    id: "double",
    slug: { ru: "dvojnye-pamyatniki", ua: "podviyni-pamyatnyky" },
    name: { ru: "Двойные памятники", ua: "Подвійні пам'ятники" },
    description: {
      ru: "Семейные комплексы для двух человек с единой симметричной композицией.",
      ua: "Сімейні комплекси для двох осіб із єдиною симетричною композицією.",
    },
    image: "px-double",
  },
  {
    id: "memorial-complex",
    slug: { ru: "memorialnye-kompleksy", ua: "memorialni-kompleksy" },
    name: { ru: "Мемориальные комплексы", ua: "Меморіальні комплекси" },
    description: {
      ru: "Памятник, плита, ограда и благоустройство в едином архитектурном стиле.",
      ua: "Пам'ятник, плита, огорожа та благоустрій у єдиному архітектурному стилі.",
    },
    image: "px-complex",
  },
  {
    id: "military",
    slug: { ru: "pamyatniki-voennym", ua: "pamyatnyky-viyskovym" },
    name: { ru: "Памятники военным", ua: "Пам'ятники військовим" },
    description: {
      ru: "Мемориалы с воинской символикой, звёздами и памятными табличками.",
      ua: "Меморіали з військовою символікою, зірками та пам'ятними табличками.",
    },
    image: "px-military",
  },
  {
    id: "cremation",
    slug: { ru: "posle-kremacii", ua: "pislya-kremacii" },
    name: { ru: "Решения после кремации", ua: "Рішення після кремації" },
    description: {
      ru: "Компактные стелы, колумбарные ниши и урны из полированного гранита.",
      ua: "Компактні стели, колумбарні ніші та урни з полірованого граніту.",
    },
    image: "px-cremation",
  },
  {
    id: "landscaping",
    slug: { ru: "blagoustrojstvo", ua: "blagoustriy" },
    name: { ru: "Благоустройство", ua: "Благоустрій" },
    description: {
      ru: "Плитка, ограды, вазы, лавочки и столы для обустройства места захоронения.",
      ua: "Плитка, огорожі, вази, лавки та столи для облаштування місця поховання.",
    },
    image: "px-landscaping",
  },
  {
    id: "art",
    slug: { ru: "hudozhestvennye-raboty", ua: "khudozhni-roboty" },
    name: { ru: "Художественные работы", ua: "Художні роботи" },
    description: {
      ru: "Портреты на граните, акриле и стекле, орнаменты и авторская гравировка.",
      ua: "Портрети на граніті, акрилі та склі, орнаменти й авторське гравіювання.",
    },
    image: "px-art",
  },
  {
    id: "children",
    slug: { ru: "detskie-pamyatniki", ua: "dytyachi-pamyatnyky" },
    name: { ru: "Детские памятники", ua: "Дитячі пам'ятники" },
    description: {
      ru: "Деликатные небольшие формы с ангелами, сердцами и мягкими линиями.",
      ua: "Делікатні невеликі форми з ангелами, серцями та м'якими лініями.",
    },
    image: "px-children",
  },
  {
    id: "premium",
    slug: { ru: "elitnye-pamyatniki", ua: "elitni-pamyatnyky" },
    name: { ru: "Элитные памятники", ua: "Елітні пам'ятники" },
    description: {
      ru: "Индивидуальные проекты со сложной архитектурой и редкими видами гранита.",
      ua: "Індивідуальні проєкти зі складною архітектурою та рідкісними видами граніту.",
    },
    image: "px-premium",
  },
];

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function getCategoryBySlug(locale: "ru" | "ua", slug: string) {
  return categories.find((c) => c.slug[locale] === slug);
}
