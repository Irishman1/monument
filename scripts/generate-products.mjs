import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const materials = ["black-granite", "grey-granite", "red-granite", "white-marble", "combined"];
const forms = ["vertical", "horizontal", "figured"];

const imageKeys = [
  "granite-headstone-1", "granite-headstone-2", "granite-headstone-3", "granite-headstone-4",
  "granite-headstone-5", "granite-headstone-6", "granite-headstone-7", "granite-headstone-8",
  "granite-headstone-9", "cemetery-monument-1", "cemetery-monument-2", "cemetery-monument-3",
  "cemetery-monument-4", "cemetery-monument-5", "cemetery-monument-6", "cemetery-monument-7",
  "cemetery-monument-8", "cemetery-monument-9", "cemetery-monument-10", "cemetery-monument-11",
  "cemetery-monument-12", "cemetery-monument-13", "cemetery-monument-14", "cemetery-monument-15",
  "black-granite-texture-1", "black-granite-texture-2", "black-granite-texture-3",
  "black-granite-texture-4", "black-granite-texture-5", "black-granite-texture-6",
  "black-granite-texture-7", "black-granite-texture-8", "black-granite-texture-9",
  "black-granite-texture-10",
];

const nameParts = {
  single: { ru: ["Классика", "Скорбь", "Вечность", "Покой", "Смирение", "Память", "Тишина", "Достоинство", "Свет", "Надежда"], ua: ["Класика", "Скорбота", "Вічність", "Спокій", "Смирення", "Пам'ять", "Тиша", "Гідність", "Світло", "Надія"] },
  double: { ru: ["Единство", "Согласие", "Вместе", "Гармония", "Союз", "Родство"], ua: ["Єдність", "Злагода", "Разом", "Гармонія", "Союз", "Спорідненість"] },
  "memorial-complex": { ru: ["Династия", "Родовой", "Семейный очаг", "Наследие"], ua: ["Династія", "Родовий", "Родинне вогнище", "Спадщина"] },
  military: { ru: ["Честь", "Доблесть", "Слава", "Мужество"], ua: ["Честь", "Доблесть", "Слава", "Мужність"] },
  cremation: { ru: ["Ниша Компакт", "Урна Классик", "Стела Мини"], ua: ["Ніша Компакт", "Урна Класик", "Стела Міні"] },
  landscaping: { ru: ["Гранитная плитка", "Ограда Классик", "Ваза Флора", "Лавочка Уют", "Стол Семейный"], ua: ["Гранітна плитка", "Огорожа Класик", "Ваза Флора", "Лавка Затишок", "Стіл Родинний"] },
  art: { ru: ["Портрет на граните", "Портрет на акриле", "Портрет на стекле", "Гравировка Орнамент"], ua: ["Портрет на граніті", "Портрет на акрилі", "Портрет на склі", "Гравіювання Орнамент"] },
  children: { ru: ["Ангел", "Звёздочка", "Незабудка", "Облачко"], ua: ["Ангел", "Зірочка", "Незабудка", "Хмаринка"] },
  premium: { ru: ["Империал", "Монарх", "Прайм Гранит", "Элит Резерв"], ua: ["Імперіал", "Монарх", "Прайм Граніт", "Еліт Резерв"] },
};

const basePriceByCategory = {
  single: 14000, double: 26000, "memorial-complex": 65000, military: 16000,
  cremation: 9000, landscaping: 4000, art: 6000, children: 11000, premium: 48000,
};

const includesByLocale = {
  ru: ["гранит выбранного цвета", "полировку лицевой стороны", "базовую гравировку ФИО и дат", "доставку по городу"],
  ua: ["граніт обраного кольору", "полірування лицьової сторони", "базове гравіювання ПІБ і дат", "доставку містом"],
};

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

let uid = 1;
const products = [];

Object.entries(nameParts).forEach(([categoryId, names]) => {
  const count = categoryId === "memorial-complex" || categoryId === "military" || categoryId === "premium" ? names.ru.length : Math.max(names.ru.length, 8);
  for (let i = 0; i < count; i++) {
    const rand = seededRandom(uid * 17 + 3);
    const material = materials[Math.floor(rand() * materials.length)];
    const form = forms[Math.floor(rand() * forms.length)];
    const nameIdx = i % names.ru.length;
    const variantNum = Math.floor(i / names.ru.length) + 1;
    const nameRu = names.ru[nameIdx] + (variantNum > 1 ? ` ${variantNum}` : "");
    const nameUa = names.ua[nameIdx] + (variantNum > 1 ? ` ${variantNum}` : "");
    const base = basePriceByCategory[categoryId];
    const priceVariance = Math.floor(rand() * base * 0.6) - base * 0.2;
    const basePrice = Math.round((base + priceVariance) / 500) * 500;
    const img1 = imageKeys[uid % imageKeys.length];
    const img2 = imageKeys[(uid * 3 + 7) % imageKeys.length];

    products.push({
      id: `${categoryId}-${uid}`,
      categoryId,
      material,
      form,
      name: { ru: nameRu, ua: nameUa },
      description: {
        ru: `Модель «${nameRu}» из натурального гранита — точное соблюдение геометрии, ручная полировка и аккуратная гравировка. Возможна корректировка размеров под ваш заказ.`,
        ua: `Модель «${nameUa}» з натурального граніту — точне дотримання геометрії, ручне полірування та акуратне гравіювання. Можливе коригування розмірів під ваше замовлення.`,
      },
      basePrice,
      heightOptions: [
        { value: "80", labelRu: "80 см", labelUa: "80 см", priceDelta: -1500 },
        { value: "100", labelRu: "100 см", labelUa: "100 см", priceDelta: 0 },
        { value: "120", labelRu: "120 см", labelUa: "120 см", priceDelta: 2200 },
        { value: "140", labelRu: "140 см", labelUa: "140 см", priceDelta: 4500 },
      ],
      thicknessOptions: [
        { value: "5", labelRu: "5 см", labelUa: "5 см", priceDelta: -800 },
        { value: "8", labelRu: "8 см", labelUa: "8 см", priceDelta: 0 },
        { value: "10", labelRu: "10 см", labelUa: "10 см", priceDelta: 1200 },
      ],
      includes: includesByLocale,
      images: [img1, img2],
      featured: rand() > 0.75,
      createdAt: Date.now() - Math.floor(rand() * 1000 * 60 * 60 * 24 * 240),
    });
    uid++;
  }
});

writeFileSync(
  path.join(__dirname, "..", "src", "data", "products.json"),
  JSON.stringify(products, null, 2),
  "utf-8",
);

console.log(`Generated ${products.length} products.`);
