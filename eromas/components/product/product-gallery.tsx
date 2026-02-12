import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "../ui/card";
import Image from "next/image";

type GalleryItem = {
  title?: string;
  Images: string[];
  Discription?: string;
  sub_discription?: string;
};

type Props = {
  images: GalleryItem[];
};

export default function ProductGallery({ images }: Props) {
  if (!images || images.length === 0) return null;

  const gridlen = (count: number) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count === 3) return "grid-cols-3";
    return "grid-cols-4";
  };

  return (
    <main className="grid gap-8 md:px-15 px-3 pb-6">
      {images.map((x, y) => (
        <Card key={y} className="items-center grid">
          <CardHeader className="w-full text-center grid gap-3">
            {x.title && (
              <CardTitle className="font-semibold text-3xl line-clamp-1">
                {x.title}
              </CardTitle>
            )}

            {x.Discription && (
              <CardDescription className="text-gray-500 text-sm text-center">
                {x.Discription}
              </CardDescription>
            )}
          </CardHeader>

          <CardContent
            className={`grid gap-2 ${gridlen(x.Images.length)}`}
          >
            {x.Images.map((img, z) => (
              <Image
                key={z}
                src={img}
                alt=""
                width={300}
                height={300}
                className="object-cover w-full rounded-md"
              />
            ))}
          </CardContent>

          {x.sub_discription && (
            <CardFooter className="w-full">
              <CardDescription className="text-[10px] text-gray-600 text-center">
                {x.sub_discription}
              </CardDescription>
            </CardFooter>
          )}
        </Card>
      ))}
    </main>
  );
}
