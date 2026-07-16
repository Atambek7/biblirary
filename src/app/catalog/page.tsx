import CatalogClient from "@/components/CatalogClient"

export default function CatalogPage({
  searchParams,
}: {
  searchParams: { genre?: string; author?: string; sort?: string; q?: string }
}) {
  return <CatalogClient initialSearchParams={searchParams} />
}
