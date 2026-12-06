import {useEffect, useState} from 'react';
import {Check, Pencil, Plus, RotateCcw, Trash2} from 'lucide-react';
import {
  CATEGORY_IMAGES,
  INITIAL_MENU_ITEMS,
  MENU_CATEGORIES,
} from '../data/cafeData';
import {DietaryOption, MenuCategory, MenuItem} from '../types/cafe';
import {ResilientImage} from './ResilientImage';

const STORAGE_KEY = 'cafe_belmonte_menu_v1';
const DIETARY_OPTIONS: DietaryOption[] = ['Veg', 'Non-Veg', 'Vegan', 'Beverage', 'Custom'];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Starters');
  const [isEditing, setIsEditing] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as MenuItem[];
        }
      }
    } catch {
      // Fall back to default editable template
    }
    return INITIAL_MENU_ITEMS;
  });

  const [newItemName, setNewItemName] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemDietary, setNewItemDietary] = useState<DietaryOption>('Veg');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(menuItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems]);

  const categoryItems = menuItems.filter((item) => item.category === activeCategory);
  const activeVisual = CATEGORY_IMAGES[activeCategory];

  const handleUpdateItem = (id: string, field: keyof MenuItem, value: string) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? {...item, [field]: value} : item)),
    );
  };

  const handleDeleteItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newItemName.trim();
    if (!trimmedName) return;

    const created: MenuItem = {
      id: `custom-${Date.now()}`,
      category: activeCategory,
      name: trimmedName,
      description:
        newItemDesc.trim() || 'Freshly prepared to order — click to customize tasting notes.',
      priceLabel: newItemPrice.trim() || 'Price on request',
      dietary: newItemDietary,
    };

    setMenuItems((prev) => [...prev, created]);
    setNewItemName('');
    setNewItemDesc('');
    setNewItemPrice('');
  };

  const handleResetMenu = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="menu"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFE6D8]/60 border-y border-[#231710]/8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B68639] mb-2">
              Curated Selections · Editable Template
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#231710] leading-tight text-balance">
              Our Menu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C493E] leading-relaxed">
              Browse all six culinary categories below. Sample items and pricing are kept flexible
              so you can customize dishes, tasting notes, and rates directly in place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isEditing && (
              <button
                type="button"
                onClick={handleResetMenu}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#231710]/20 bg-white hover:bg-[#FAF6EF] text-xs sm:text-sm font-medium text-[#3A271C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Template</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              aria-pressed={isEditing}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] ${
                isEditing
                  ? 'bg-[#B68639] text-white hover:bg-[#9D722E]'
                  : 'bg-[#231710] text-[#FAF6EF] hover:bg-[#3A271C]'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>Customize Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] ${
                  isActive
                    ? 'bg-[#231710] text-[#FAF6EF] shadow-xs'
                    : 'bg-white/80 text-[#3A271C] hover:bg-white border border-[#231710]/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-3xl overflow-hidden bg-[#231710]">
              <ResilientImage
                src={activeVisual.src}
                alt={activeVisual.alt}
                fallbackLabel={activeCategory}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A100A]/85 via-[#1A100A]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-medium tracking-wide text-[#D4AA63]">
                  {activeCategory}
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold leading-snug">
                  {activeVisual.caption}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#231710]/8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#231710]/10">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710]">
                  {activeCategory}
                </h3>
                <span className="text-xs sm:text-sm text-[#6E5B4F] tabular-nums">
                  {categoryItems.length} {categoryItems.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {categoryItems.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-serif text-xl text-[#3A271C]">
                    No items listed in {activeCategory} yet.
                  </p>
                  <p className="mt-1 text-sm text-[#6E5B4F]">
                    Click Customize Menu to add your dishes and beverages.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#231710]/10">
                  {categoryItems.map((item) => (
                    <div key={item.id} className="py-5 first:pt-4 last:pb-2">
                      {isEditing ? (
                        <div className="space-y-3 bg-[#FAF6EF] p-4 rounded-2xl border border-[#231710]/10">
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-6">
                              <label className="block text-xs font-medium text-[#5C493E] mb-1">
                                Dish / Beverage Name
                              </label>
                              <input
                                type="text"
                                value={item.name}
                                onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-white border border-[#231710]/15 text-sm font-medium text-[#231710] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                              />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-xs font-medium text-[#5C493E] mb-1">
                                Dietary / Type
                              </label>
                              <select
                                value={item.dietary}
                                onChange={(e) =>
                                  handleUpdateItem(item.id, 'dietary', e.target.value)
                                }
                                className="w-full px-3 py-2 rounded-lg bg-white border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                              >
                                {DIETARY_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-xs font-medium text-[#5C493E] mb-1">
                                Price Label
                              </label>
                              <input
                                type="text"
                                value={item.priceLabel}
                                placeholder="e.g. ₹350"
                                onChange={(e) =>
                                  handleUpdateItem(item.id, 'priceLabel', e.target.value)
                                }
                                className="w-full px-3 py-2 rounded-lg bg-white border border-[#231710]/15 text-sm text-[#231710] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
                            <div className="flex-1 w-full">
                              <label className="block text-xs font-medium text-[#5C493E] mb-1">
                                Description
                              </label>
                              <textarea
                                rows={2}
                                value={item.description}
                                onChange={(e) =>
                                  handleUpdateItem(item.id, 'description', e.target.value)
                                }
                                className="w-full px-3 py-2 rounded-lg bg-white border border-[#231710]/15 text-sm text-[#3A271C] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                              />
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-800/20 text-red-900 hover:bg-red-50 text-xs font-medium transition-colors shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                              <h4 className="font-serif text-xl font-semibold text-[#231710]">
                                {item.name}
                              </h4>
                              <span className="text-xs text-[#6E5B4F]">· {item.dietary}</span>
                            </div>
                            <p className="mt-1.5 text-sm text-[#5C493E] leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <span className="text-sm font-medium text-[#B68639] tabular-nums whitespace-nowrap shrink-0 pt-1">
                            {item.priceLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {isEditing && (
              <form
                onSubmit={handleAddItem}
                className="mt-6 pt-6 border-t border-[#231710]/10 space-y-3"
              >
                <p className="text-xs font-semibold tracking-wide text-[#B68639]">
                  Add New Item to {activeCategory}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <input
                    type="text"
                    required
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="New dish or beverage name"
                    className="sm:col-span-5 px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                  />
                  <select
                    value={newItemDietary}
                    onChange={(e) => setNewItemDietary(e.target.value as DietaryOption)}
                    aria-label="New item dietary type"
                    className="sm:col-span-3 px-3 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                  >
                    {DIETARY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    placeholder="Optional price"
                    className="sm:col-span-4 px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={newItemDesc}
                    onChange={(e) => setNewItemDesc(e.target.value)}
                    placeholder="Short tasting description (optional)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#231710] hover:bg-[#3A271C] text-[#FAF6EF] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add Item</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
