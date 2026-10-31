import type { JSX } from "hono/jsx";

export type ImageProps = {
  src: string;
  alt?: string;
  caption?: string;
  width?: number | string;
  height?: number | string;
  loading?: "lazy" | "eager";
  priority?: boolean;
  class?: string;
};

export function Image({
  src,
  alt = "",
  caption,
  width,
  height,
  loading = "lazy",
  priority = false,
  class: className,
}: ImageProps) {
  const displayCaption = caption || (alt && alt !== "alt" && alt !== src ? alt : undefined);

  return (
    <figure class="my-6 flex flex-col items-center">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        class="overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:opacity-95 transition-opacity inline-block"
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : loading}
          decoding="async"
          fetchpriority={priority ? "high" : undefined}
          class={`max-w-full h-auto block ${className ?? ""}`.trim()}
        />
      </a>
      {displayCaption && (
        <figcaption class="mt-2 text-sm text-gray-500 text-center font-normal">
          {displayCaption}
        </figcaption>
      )}
    </figure>
  );
}

export function MarkdownImage(props: JSX.IntrinsicElements["img"]) {
  return (
    <img
      loading="lazy"
      decoding="async"
      class="rounded-lg shadow-sm border border-gray-200 mx-auto my-4 max-w-full h-auto block"
      {...props}
    />
  );
}

export const mdxComponents = {
  Image,
  img: MarkdownImage,
};
