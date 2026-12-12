import { PawPrint } from "@phosphor-icons/react/ssr"

import { cn } from "@/lib/cn"

export function Marca({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center bg-marca text-white",
        className
      )}
    >
      <PawPrint weight="fill" className="size-[55%]" />
    </span>
  )
}
