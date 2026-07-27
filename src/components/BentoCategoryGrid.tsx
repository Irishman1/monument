import type { CategoryDef, CategoryId } from "@/lib/categories";
import type { Locale } from "@/lib/i18n/config";
import CategoryCard from "./CategoryCard";

const icons: Record<CategoryId, string> = {
  single: "/icons/single.png",
  double: "/icons/double.png",
  "memorial-complex": "/icons/complex.png",
  military: "/icons/military.png",
  cremation: "/icons/cremation.png",
  landscaping: "/icons/landscaping.png",
  art: "/icons/art.png",
  children: "/icons/children.png",
  premium: "/icons/premium.png",
};

export default function BentoCategoryGrid({ categories, locale }: { categories: CategoryDef[]; locale: Locale }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
      {categories.map((c) => (
        <CategoryCard
          key={c.id}
          category={c}
          locale={locale}
          icon={icons[c.id]}
          className="min-h-[160px] lg:min-h-[190px]"
        />
      ))}
    </div>
  );
}
