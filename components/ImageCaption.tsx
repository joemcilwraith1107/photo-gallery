

export default function ImageCaption({ caption }: { caption: string }) {


  return (
  <div className="pointer-events-none absolute inset-x-0 bottom-0 top-3/4 flex items-center justify-center bg-neutral-900/40 lg:inset-0 lg:top-0 lg:bg-neutral-900/0 lg:transition-colors lg:duration-300 lg:group-hover:bg-neutral-900/40">
      <span className="px-2 text-center text-xs font-medium text-white lg:text-lg lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100">
      		{caption}
							</span>
						</div>
  )
}
