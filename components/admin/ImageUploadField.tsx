"use client"

import * as React from "react"
import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import { Image02Icon } from "@hugeicons/core-free-icons"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ImageUploadField({
  name,
  label,
  currentUrl,
  className,
  aspect = "aspect-video",
}: {
  name: string
  label: string
  currentUrl?: string | null
  className?: string
  aspect?: string
}) {
  const [preview, setPreview] = React.useState<string | null>(null)
  const inputId = React.useId()

  React.useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) {
      setPreview(null)
      return
    }
    setPreview(URL.createObjectURL(file))
  }

  const displayUrl = preview ?? currentUrl ?? null

  return (
    <div className={className}>
      <Label htmlFor={inputId}>{label}</Label>
      <div className="mt-1.5 flex items-center gap-3">
        <div
          className={`relative flex w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface ${aspect}`}
        >
          {displayUrl ? (
            <Image
              src={displayUrl}
              alt="Preview"
              fill
              sizes="96px"
              unoptimized={preview !== null}
              className="object-cover"
            />
          ) : (
            <HugeiconsIcon
              icon={Image02Icon}
              strokeWidth={1.5}
              className="size-6 text-muted-foreground"
            />
          )}
        </div>
        <Input
          id={inputId}
          name={name}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleChange}
          className="h-auto flex-1 py-1"
        />
      </div>
    </div>
  )
}
