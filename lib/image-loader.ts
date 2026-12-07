type ImageLoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

/**
 * GitHub Pages serves the exported site under a repository sub-path, and has
 * no image optimiser. Return the original file, prefixed once with the base
 * path when the source is local.
 */
export default function imageLoader({ src }: ImageLoaderProps) {
  if (/^(?:https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
