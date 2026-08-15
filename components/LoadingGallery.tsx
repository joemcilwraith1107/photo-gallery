

//biome-ignore-start lint/suspicious/noArrayIndexKey: simple map through a count passed to the component
export default async function LoadingGallery({ size }: {size: number}) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {[...Array(size)].map((_, index) => (
        <div key={index} className="group relative aspect-square w-full overflow-hidden rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          <div className="animate-pulse rounded-md bg-muted h-full w-full"></div>
        </div>
      ))}
    </div>
  )
}
//biome-ignore-end lint/suspicious/noArrayIndexKey: simple map through a count passed to the component
