import type { Company } from "@/types/company"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface CompanyTableProps {
  companies: Company[]
}

/**
 * Company Table (formatted only — no logic/UI changes)
 */
export function CompanyTable({ companies }: CompanyTableProps) {
  return (
    <div className="border rounded-xl bg-card overflow-hidden shadow-sm animate-fade-in">
      <Table>
        <TableHeader>
          <TableRow className="sticky top-0 z-10 bg-card/80 border-b backdrop-blur-sm">
            <TableHead className="py-4 w-[300px] font-medium text-foreground">
              Company
            </TableHead>
            <TableHead className="py-4 font-medium">Industry</TableHead>
            <TableHead className="py-4 font-medium">Location</TableHead>
            <TableHead className="py-4 text-right font-medium">Employees</TableHead>
            <TableHead className="py-4 text-right font-medium">Founded</TableHead>
            <TableHead className="py-4 text-right font-medium">Revenue</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {companies.map((company) => (
            <TableRow
              key={company.id}
              className="hover:bg-muted/30 transition-colors duration-200"
            >
              {/* Company */}
              <TableCell className="py-4">
                <div className="flex items-center gap-3">

                  {/* Logo */}
                  <div className="relative h-10 w-10 bg-muted rounded-lg overflow-hidden flex-shrink-0 border">
                    <Image
                      src={company.logo || "/placeholder.svg"}
                      alt={`${company.name} logo`}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Name + Website */}
                  <div className="min-w-0">
                    <p className="font-medium text-foreground leading-tight">
                      {company.name}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {company.website}
                    </p>
                  </div>
                </div>
              </TableCell>

              {/* Industry */}
              <TableCell className="py-4">
                <Badge
                  variant="secondary"
                  className="text-primary bg-primary/10 border-primary/20 px-2 py-1 rounded-md"
                >
                  {company.industry}
                </Badge>
              </TableCell>

              {/* Location */}
              <TableCell className="text-muted-foreground py-4">
                {company.location}
              </TableCell>

              {/* Employees */}
              <TableCell className="text-right text-muted-foreground py-4">
                {company.employees.toLocaleString()}
              </TableCell>

              {/* Founded */}
              <TableCell className="text-right text-muted-foreground py-4">
                {company.founded}
              </TableCell>

              {/* Revenue */}
              <TableCell className="text-right font-medium text-foreground py-4">
                {company.revenue}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
