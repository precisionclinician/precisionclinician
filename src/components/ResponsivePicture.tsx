import { useState } from 'react';

export interface ResponsiveImageSpec {
  slug: string;
  pexelsId: string;
  width: number;
  height: number;
  alt: string;
}

export const STOCK_IMAGES: Record<
  'hero' | 'services' | 'telehealth' | 'evaluation' | 'about' | 'cta',
  ResponsiveImageSpec
> = {
  hero: {
    slug: 'hero-psychiatry-session',
    pexelsId: '4101143',
    width: 1920,
    height: 1280,
    alt: 'Illustrative photo of a psychiatric clinician listening attentively to an adult patient in a calm sunlit office',
  },
  services: {
    slug: 'services-consult',
    pexelsId: '7176055',
    width: 1920,
    height: 1450,
    alt: 'Illustrative photo of a mental health specialist and patient seated in conversation in a quiet room',
  },
  telehealth: {
    slug: 'telepsychiatry-visit',
    pexelsId: '4266941',
    width: 1920,
    height: 2880,
    alt: 'Illustrative photo of a clinician consulting with a patient using a digital tablet in a calm office',
  },
  evaluation: {
    slug: 'evaluation-approach',
    pexelsId: '5699471',
    width: 1920,
    height: 2880,
    alt: 'Illustrative photo of a female mental health clinician speaking calmly with a client during an intake session',
  },
  about: {
    slug: 'about-clinic',
    pexelsId: '4098148',
    width: 1920,
    height: 2880,
    alt: 'Illustrative photo of a healthcare professional taking thoughtful notes at a quiet desk',
  },
  cta: {
    slug: 'cta-band',
    pexelsId: '7176286',
    width: 1920,
    height: 1280,
    alt: 'Illustrative photo of a clinician holding a clipboard while talking with patients in a bright consultation room',
  },
};

interface ResponsivePictureProps {
  spec: ResponsiveImageSpec;
  sizes: string;
  className?: string;
  priority?: boolean;
}

export function ResponsivePicture({
  spec,
  sizes,
  className = 'h-full w-full object-cover',
  priority = false,
}: ResponsivePictureProps) {
  const [fallbackActive, setFallbackActive] = useState(false);

  const pexelsFallbackUrl = `https://images.pexels.com/photos/${spec.pexelsId}/pexels-photo-${spec.pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=1920`;
  const webpSrcSet = `/images/${spec.slug}-800.webp 800w, /images/${spec.slug}-1280.webp 1280w, /images/${spec.slug}-1920.webp 1920w`;

  if (fallbackActive) {
    return (
      <img
        src={pexelsFallbackUrl}
        alt={spec.alt}
        width={spec.width}
        height={spec.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    );
  }

  return (
    <picture className="block h-full w-full">
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={`/images/${spec.slug}-1920.webp`}
        alt={spec.alt}
        width={spec.width}
        height={spec.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFallbackActive(true)}
        className={className}
      />
    </picture>
  );
}
