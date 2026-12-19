
import {
  Newspaper,
  Building2,
  FlaskConical,
  BriefcaseBusiness,
  GraduationCap
} from 'lucide-react'

export type NewsCategory =
  | 'All'
  | 'Industry'
  | 'Research'
  | 'Careers'
  | 'Education'
  | 'Regulatory'

interface NewsCategoriesProps {
  activeCategory: NewsCategory
  onCategoryChange: (category: NewsCategory) => void
}

const categories = [
  { name: 'All', icon: Newspaper },
  { name: 'Industry', icon: Building2 },
  { name: 'Research', icon: FlaskConical },
  { name: 'Careers', icon: BriefcaseBusiness },
  { name: 'Education', icon: GraduationCap },
  { name: 'Regulatory', icon: Newspaper }
] as const

function NewsCategories({
  activeCategory,
  onCategoryChange
}: NewsCategoriesProps) {
  return (
    <section className="news-category-section">
      <div
        className="news-category-list"
        role="tablist"
        aria-label="News categories"
      >
        {categories.map(category => {
          const Icon = category.icon
          const isActive = activeCategory === category.name

          return (
            <button
              key={category.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`news-category-button ${
                isActive ? 'active' : ''
              }`}
              onClick={() =>
                onCategoryChange(category.name)
              }
            >
              <Icon size={16} />
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default NewsCategories
