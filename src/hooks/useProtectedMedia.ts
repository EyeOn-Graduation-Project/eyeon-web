import { useEffect, useState } from 'react'
import { fetchMediaBlob } from '../services/mediaService'
import type { ReportMedia } from '../types/reportDetails'

type LoadedMedia = {
  key: string
  photo?: string
  videoUrl?: string
  photoFailed: boolean
  videoFailed: boolean
}

export function useProtectedMedia(media: ReportMedia) {
  const { photo, videoUrl } = media
  const key = `${photo ?? ''}|${videoUrl ?? ''}`
  const [loaded, setLoaded] = useState<LoadedMedia | null>(null)

  useEffect(() => {
    if (!photo && !videoUrl) return

    let ignore = false
    const objectUrls: string[] = []

    const load = async (url?: string) => {
      if (!url) return undefined
      try {
        const blob = await fetchMediaBlob(url)
        const objectUrl = URL.createObjectURL(blob)
        objectUrls.push(objectUrl)
        return objectUrl
      } catch {
        return null // null means "failed to load"
      }
    }

    Promise.all([load(photo), load(videoUrl)]).then(([photoBlob, videoBlob]) => {
      if (ignore) {
        objectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl))
        return
      }
      setLoaded({
        key,
        photo: photoBlob ?? undefined,
        videoUrl: videoBlob ?? undefined,
        photoFailed: photoBlob === null,
        videoFailed: videoBlob === null,
      })
    })

    return () => {
      ignore = true
      objectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl))
    }
  }, [photo, videoUrl, key])

  const current = loaded !== null && loaded.key === key ? loaded : null
  const hasMedia = Boolean(photo || videoUrl)

  return {
    media: { ...media, photo: current?.photo, videoUrl: current?.videoUrl },
    isLoading: hasMedia && current === null,
    photoFailed: current?.photoFailed ?? false,
    videoFailed: current?.videoFailed ?? false,
  }
}