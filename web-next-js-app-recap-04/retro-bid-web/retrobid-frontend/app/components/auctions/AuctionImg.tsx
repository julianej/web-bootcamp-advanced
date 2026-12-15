
import Image from "next/image";

interface AuctionImageProps {
  imageUrl?: string | null;
  title: string;
}

export default function AuctionImage({
  imageUrl,
  title,
}: AuctionImageProps) {
  return (
    <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={title}
          width={800}
          height={450}
          loading="eager"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-xs font-medium uppercase tracking-widest text-neutral-400">
          No image available
        </div>
      )}
    </div>
  );
}
