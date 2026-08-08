"use client"
import { TImagesSelect } from '@/lib/db/schema';
import dynamic from 'next/dynamic'

const DynamicHomeImage = dynamic(() => import('@/components/HomeImage'), { ssr: false })

export default function HomeImageLoader({
	images,
}: {
	images: Promise<TImagesSelect[]>;
}) {
  return (
    <DynamicHomeImage images={images} />
  )
}
