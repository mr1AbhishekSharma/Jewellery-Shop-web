import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";

export default function AnalyticsPage() {
  return (
    <SectionPlaceholder
      title="Analytics"
      description="Gain insights into your business performance with detailed reports."
      icon={
        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      }
      primaryAction={{ label: "Generate Report", href: "/analytics/reports", disabled: true }}
      secondaryActions={[
        { label: "Sales Dashboard", href: "/analytics/sales", disabled: true },
        { label: "Inventory Report", href: "/analytics/inventory", disabled: true },
      ]}
      features={[
        "Sales trends and revenue analytics",
        "Customer behavior insights",
        "Product performance metrics",
        "Inventory turnover analysis",
        "Custom report builder",
      ]}
    />
  );
}