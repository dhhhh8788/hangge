import type { ImageSize } from "@/lib/types"

const BASE =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt="

export function t2i(prompt: string, imageSize: ImageSize) {
  return `${BASE}${encodeURIComponent(prompt)}&image_size=${imageSize}`
}

