import {
  Apple,
  Baby,
  Gamepad2Icon,
  Guitar,
  Handbag,
  House,
  LaptopMinimal,
  LucideForkKnife,
  MoreHorizontalIcon,
  SmartphoneIcon,
  ShirtIcon,
  Tv2Icon,
} from "lucide-react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Card, CardContent } from "../ui/card";
import ProducList from "@/app/shop/page";

export default function Information() {
  
  const categories = [
    { icon: <LucideForkKnife size={16} />, title: "Appliances", link: "#" },
    { icon: <SmartphoneIcon size={16} />, title: "Phones", link: "#" },
    { icon: <Handbag size={16} />, title: "Beauty", link: "#" },
    { icon: <House size={16} />, title: "Home & Office", link: "#" },
    { icon: <Tv2Icon size={16} />, title: "Electronics", link: "#" },
    { icon: <ShirtIcon size={16} />, title: "Fashion", link: "#" },
    { icon: <Apple size={16} />, title: "Supermarket", link: "#" },
    { icon: <LaptopMinimal size={16} />, title: "Computers", link: "#" },
    { icon: <Baby size={16} />, title: "Baby Products", link: "#" },
    { icon: <Gamepad2Icon size={16} />, title: "Gaming", link: "#" },
    { icon: <Guitar size={16} />, title: "Musical Instruments", link: "#" },
    {
      icon: (
        <MoreHorizontalIcon
          size={16}
          className="border border-gray-600 rounded-full p-0.5"
        />
      ),
      title: "Other Categories",
      link: "#",
    },
  ];

  const slides = [
    { image: "/test.jpg" },
    { image: "/test2.jpg" },
    { image: "/test.jpg" },
  ];

  const updates = [
    { image: "/test.jpg", title: "Men Fashion" },
    { image: "/test2.jpg", title: "Women Fashion" },
    { image: "/test.jpg", title: "Electronics Deals" },
    { image: "/test2.jpg", title: "Home Essentials" },
    { image: "/test.jpg", title: "Gaming Gear" },
  ];

  return (
    <main
      className="w-full space-y-2 bg-blend-hard-light bg-gray-600"
      style={{
        backgroundImage: `url('/test.jpg')`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* HERO SECTION */}
      <section className=" w-full mt-15 px-2 md:px-10 py-4">
        <div className="flex gap-5 items-start">
          {/* CATEGORY SIDEBAR */}
          <aside className="hidden md:flex flex-col w-60 bg-white rounded-2xl shadow-md p-3 text-sm">
            {categories.map((cat, i) => (
              <Link
                key={i}
                href={cat.link}
                className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-blue-50 hover:text-blue-600 transition"
              >
                {cat.icon}
                <span>{cat.title}</span>
              </Link>
            ))}
          </aside>

          {/* HERO CAROUSEL */}
          <div className="flex-1">
            <Carousel className="relative">
              <CarouselContent>
                {slides.map((slide, i) => (
                  <CarouselItem key={i}>
                    <Card className="h-90 overflow-hidden rounded-2xl">
                      <CardContent
                        className="h-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${slide.image})`,
                        }}
                      />
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* UPDATES / HORIZONTAL CARDS */}
      <section className="px-2 md:px-10">
        <h2 className="text-lg font-extrabold font-mono mb-3 text-gray-600 ">
          Trending Categories
        </h2>

        <Carousel>
          <CarouselContent className="-ml-2">
            {updates.map((item, i) => (
              <CarouselItem
                key={i}
                className="pl-2 px-2 basis-1/2 md:basis-1/4 lg:basis-1/5"
              >
                <Card className="overflow-hidden rounded-xl shadow-sm hover:shadow-md transition">
                  <CardContent className="p-0">
                    <div
                      className="h-32 bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="p-2 text-sm font-medium text-center">
                      {item.title}
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
      <div className="px-2 md:px-10 py-9">
        <ProducList category="Food"/>
        <ProducList category="technology" />
      </div>
    </main>
  );
}
