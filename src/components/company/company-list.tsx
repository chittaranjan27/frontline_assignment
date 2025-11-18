"use client"

import { useState } from "react"
import type { Company } from "@/types/company"
import type { ViewMode, SortOption } from "@/types/filters"

import { CompanyCard } from "./company-card"
import { CompanyTable } from "./company-table"
import { CompanyFilters } from "@/components/filters/company-filters"
import { ViewToggle } from "../view-toggle"
import { SortSelect } from "../sort-select"
import { Pagination } from "../pagination"
import { EmptyState } from "../empty-state"

import { useCompanyFilters } from "@/hooks/use-companies"
import { usePagination } from "@/hooks/use-pagination"

import {
  DEFAULT_INDUSTRY,
  DEFAULT_LOCATION,
  DEFAULT_SORT,
  DEFAULT_VIEW,
  ITEMS_PER_PAGE
} from "@/lib/constants"

interface CompanyListProps {
  companies: Company[]
}

/**
 * Main Company List Component
 * Only formatting improved — logic unchanged
 */
export function CompanyList({ companies }: CompanyListProps) {
  // Filter state
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState(DEFAULT_INDUSTRY)
  const [selectedLocation, setSelectedLocation] = useState(DEFAULT_LOCATION)
  const [sortBy, setSortBy] = useState<SortOption>(DEFAULT_SORT)

  // View mode (grid or table)
  const [view, setView] = useState<ViewMode>(DEFAULT_VIEW)

  // Apply filters + sorting
  const filteredCompanies = useCompanyFilters(companies, {
    searchQuery,
    industry: selectedIndustry,
    location: selectedLocation,
    sortBy
  })

  // Apply pagination
  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage
  } = usePagination(filteredCompanies, ITEMS_PER_PAGE)

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* FILTERS SECTION */}
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <CompanyFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedIndustry={selectedIndustry}
          onIndustryChange={setSelectedIndustry}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />
      </div>

      {/* CONTROLS SECTION */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

        {/* Count */}
        <p className="text-sm font-medium text-muted-foreground bg-muted py-1.5 px-3 rounded-md">
          <span className="font-semibold text-foreground">
            {filteredCompanies.length}
          </span>{" "}
          {filteredCompanies.length === 1 ? "company" : "companies"} found
        </p>

        {/* Sort + View Toggle */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <SortSelect sortBy={sortBy} onSortChange={setSortBy} />
          <ViewToggle view={view} onViewChange={setView} />
        </div>
      </div>

      {/* CONTENT SECTION */}
      {paginatedItems.length === 0 ? (
        <div className="py-16">
          <EmptyState />
        </div>
      ) : view === "grid" ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {paginatedItems.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      ) : (
                      <div className="rounded-xl border bg-card p-4 shadow-sm overflow-x-auto animate-fade-in">
          <CompanyTable companies={paginatedItems} />
        </div>
      )}

      {/* PAGINATION */}
      {paginatedItems.length > 0 && totalPages > 1 && (
        <div className="pt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
          />
        </div>
      )}
    </div>
  )
}
