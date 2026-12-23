import { optimizedImage } from "@/lib/image-url";

/**
 * Blog cover for cards. Covers often carry text and come in different shapes,
 * so the whole image is shown and a blurred copy fills any space left over.
 */
export default function BlogCardImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const url = optimizedImage(src, 800);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-slate-200">
      {url ? (
        <>
          <img
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl"
            decoding="async"
            loading="lazy"
            src={url}
          />
          <img
            alt={alt}
            className="relative h-full w-full object-contain"
            decoding="async"
            loading="lazy"
            src={url}
          />
        </>
      ) : null}
    </div>
  );
}
