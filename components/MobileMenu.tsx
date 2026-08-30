"use client"

import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

export default function MobileMenu({links}: {links: {
  internal: { name: string; link: string }[],
  external: { name: string; link: string }[]
}}) {

  return (
    <Drawer swipeDirection="up">
      <DrawerTrigger render={<Button variant="ghost" />} className="lowercase">menu</DrawerTrigger>
      <DrawerContent className="h-[50vh] w-full items-center">
        <div className="flex flex-col items-center justify-center align-middle h-full gap-4 text-muted-foreground">
          {links.internal.map((link) => (
            <DrawerClose
              key={link.name}
              nativeButton={false}
              render={<Link href={link.link} />}
            >
              {link.name}
            </DrawerClose>
          ))}
          <Separator />
          {links.external.map((link) => (
            <DrawerClose
              key={link.name}
              nativeButton={false}
              render={<Link href={link.link} />}
            >
              {link.name}
            </DrawerClose>
          ))}

        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" size="icon-sm" />}>X</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
