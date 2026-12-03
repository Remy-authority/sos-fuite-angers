'use client'

import { useEffect } from 'react'

/**
 * Bloc 1 des pages intérieures au téléphone : la photo part en version légère (vitesse mobile),
 * puis passe en version nette une fois la page chargée. Le navigateur garde la photo affichée
 * jusqu'à ce que la nette soit prête, sans clignement.
 */
export default function NetteteApresChargement() {
  useEffect(() => {
    const passer = () =>
      document.querySelectorAll<HTMLImageElement>('img[data-tailles-nettes]').forEach((img) => {
        img.sizes = img.dataset.taillesNettes ?? img.sizes
      })
    if (document.readyState === 'complete') return passer()
    window.addEventListener('load', passer, { once: true })
    return () => window.removeEventListener('load', passer)
  }, [])
  return null
}
