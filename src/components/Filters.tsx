import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  sortBy: string;
}

export const Filters = ({ onFilterChange }: FiltersProps) => {
  const [expandedSections, setExpandedSections] = useState({
    customizable: true,
    idealFor: false,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false,
  });

  const [selectedFilters, setSelectedFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 1000],
    sortBy: "recommended",
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section],
    });
  };

  const handleCategoryChange = (category: string) => {
    const updatedCategories = selectedFilters.categories.includes(category)
      ? selectedFilters.categories.filter((c) => c !== category)
      : [...selectedFilters.categories, category];

    const newFilters = { ...selectedFilters, categories: updatedCategories };
    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <aside className="filters">
      <div className="filters-header">
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("idealFor")}
        >
          <span>IDEAL FOR</span>
          {expandedSections.idealFor ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.idealFor && (
          <div className="filter-options">
            <label>
              <input
                type="checkbox"
                onChange={() => handleCategoryChange("men")}
              />
              <span>Men</span>
            </label>
            <label>
              <input
                type="checkbox"
                onChange={() => handleCategoryChange("women")}
              />
              <span>Women</span>
            </label>
            <label>
              <input
                type="checkbox"
                onChange={() => handleCategoryChange("kids")}
              />
              <span>Baby & Kids</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("occasion")}
        >
          <span>OCCASION</span>
          {expandedSections.occasion ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.occasion && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("work")}
        >
          <span>WORK</span>
          {expandedSections.work ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.work && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("fabric")}
        >
          <span>FABRIC</span>
          {expandedSections.fabric ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.fabric && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("segment")}
        >
          <span>SEGMENT</span>
          {expandedSections.segment ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.segment && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("suitableFor")}
        >
          <span>SUITABLE FOR</span>
          {expandedSections.suitableFor ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.suitableFor && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("rawMaterials")}
        >
          <span>RAW MATERIALS</span>
          {expandedSections.rawMaterials ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.rawMaterials && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("pattern")}
        >
          <span>PATTERN</span>
          {expandedSections.pattern ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.pattern && (
          <div className="filter-options">
            <label>
              <input type="checkbox" />
              <span>All</span>
            </label>
          </div>
        )}
      </div>
    </aside>
  );
};
