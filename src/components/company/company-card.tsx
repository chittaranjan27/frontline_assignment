import type { Company } from "@/types/company"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Users,
  Calendar,
  DollarSign,
  ExternalLink,
  Building2
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface CompanyCardProps {
  company: Company
  className?: string
}

/**
 * Enhanced Company Card Component
 * Improved formatting only – structure and logic unchanged.
 */
export function CompanyCard({ company, className }: CompanyCardProps) {
  const handleWebsiteClick = () => {
    const url = company.website.startsWith("http")
      ? company.website
      : `https://${company.website}`

    window.open(url, "_blank")
  }

  const formatRevenue = (revenue: string) => {
    return revenue.replace(/([A-Z])/g, " $1").trim()
  }

  const getEmployeeSizeColor = (employees: number) => {
    if (employees < 100)
      return "text-green-600 bg-green-50 border-green-200"
    if (employees < 1000)
      return "text-blue-600 bg-blue-50 border-blue-200"
    if (employees < 10000)
      return "text-purple-600 bg-purple-50 border-purple-200"
    return "text-orange-600 bg-orange-50 border-orange-200"
  }

  return (
    <Card
      className={`group cursor-pointer border-2 transition-all duration-300 animate-fade-up smooth-transform
                  hover:scale-[1.02] hover:shadow-lg hover:border-primary/30 h-full flex flex-col ${className}`}
    >
      {/* HEADER */}
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          
          {/* Logo */}
          <div
            className="relative h-16 w-16 rounded-xl overflow-hidden flex-shrink-0
                       bg-gradient-to-br from-secondary to-secondary/80
                       group-hover:shadow-md transform group-hover:scale-105 smooth-transform"
          >
            {company.logo ? (
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                fill
                className="object-cover"
                sizes="64px"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center
                           bg-gradient-to-br from-primary/20 to-primary/10"
              >
                <Building2 className="h-6 w-6 text-primary" />
              </div>
            )}
          </div>

          {/* Name + Website */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle
                className="text-xl font-bold text-balance transition-colors
                           group-hover:text-primary"
              >
                {company.name}
              </CardTitle>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleWebsiteClick}
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>

            <CardDescription className="flex items-center gap-2 text-sm">
              <ExternalLink className="h-3 w-3 flex-shrink-0" />
              <span
                className="truncate cursor-pointer hover:text-primary transition-colors"
                onClick={handleWebsiteClick}
              >
                {company.website}
              </span>
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      {/* BODY */}
      <CardContent className="space-y-5 flex-1 flex flex-col">

        {/* Description */}
        <div className="relative">
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty line-clamp-3">
            {company.description}
          </p>
          <div
            className="absolute bottom-0 right-0 w-20 h-6
                       bg-gradient-to-l from-background to-transparent"
          />
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <Badge
            variant="secondary"
            className="bg-primary/15 text-primary border-primary/25
                       px-3 py-1.5 font-medium text-sm"
          >
            {company.industry}
          </Badge>

          <Badge
            variant="outline"
            className={`border-2 px-3 py-1.5 font-medium text-sm 
                        ${getEmployeeSizeColor(company.employees)}`}
          >
            {company.employees < 1000
              ? `${company.employees}+ employees`
              : `${(company.employees / 1000).toFixed(1)}k+ employees`}
          </Badge>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-2 gap-4 text-sm">

          {/* Location */}
          <div
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50
                       hover:bg-muted transition-colors"
          >
            <div className="p-2 rounded-full border bg-background">
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-medium truncate">{company.location}</p>
            </div>
          </div>

          {/* Founded */}
          <div
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50
                       hover:bg-muted transition-colors"
          >
            <div className="p-2 rounded-full border bg-background">
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Founded</p>
              <p className="font-medium">{company.founded}</p>
            </div>
          </div>

          {/* Revenue */}
          <div
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50
                       hover:bg-muted transition-colors"
          >
            <div className="p-2 rounded-full border bg-background">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Revenue</p>
              <p className="font-medium">{formatRevenue(company.revenue)}</p>
            </div>
          </div>

          {/* Team Size */}
          <div
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50
                       hover:bg-muted transition-colors"
          >
            <div className="p-2 rounded-full border bg-background">
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Team Size</p>
              <p className="font-medium">
                {company.employees.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2 mt-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleWebsiteClick}
            className="flex-1 hover:border-primary transition-colors"
          >
            Visit Website
          </Button>

          <Button
            size="sm"
            className="flex-1 transition-all hover:scale-105"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
