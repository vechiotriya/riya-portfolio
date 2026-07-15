"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { projects } from "@/constants/data";
import { cn } from "@/lib/utils";
import {
  Castle,
  Clover,
  Disc3,
  ExternalLink,
  Gamepad2,
  Github,
  Hammer,
  Sparkles,
  Sword,
  Swords,
  TabletSmartphone,
} from "lucide-react";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";

const ProjectInfo = () => {
  const { id } = useParams();
  const projectData = projects.find((project) => project.id === id);
  if (!projectData) notFound();

  return (
    <main className=" flex flex-col">
      <div className="relative">
        <Image
          src={projectData?.image || ""}
          alt={projectData?.name || ""}
          width={500}
          height={1300}
          className="w-full border-b-4 border-black h-100 object-cover object-[50%_50%]"
        />
        <div className="absolute inset-0 bg-black/5" />
      </div>
      <section className="flex relative flex-col items-center w-full h-full px-6">
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-20 grid-rows-20 w-full h-full">
            {Array.from({ length: 400 }).map((_, i) => (
              <div key={i} className="border-2 border-black/30"></div>
            ))}
          </div>
        </div>
        <Sparkles className="w-12 h-12 absolute inset-0 top-8 left-3 animate-bounce text-purple-400 opacity-40" />
        <Clover className="w-15 h-15 absolute inset-0 top-50 left-45 animate-bounce text-emerald-400 opacity-40" />
        <TabletSmartphone className="w-15 h-15 absolute top-30 right-20 animate-bounce text-yellow-400 opacity-40" />
        <Disc3 className="w-15 h-15 absolute top-70 right-10 animate-spin text-blue-400 opacity-40"/>
        <Gamepad2 className="w-15 h-15 absolute top-130 left-70 animate-spin text-red-700 opacity-40"/>
        <Swords className="w-15 h-15 absolute top-150 right-50 animate-pulse text-green-700 opacity-40"/>
        <h1 className="pixel-font text-3xl block my-7 bg-linear-to-r from-pink-800 via-purple-500 to-blue-800 bg-clip-text text-transparent mt-30">
          {projectData?.name.toUpperCase()}
        </h1>
        <div className="flex flex-col md:flex-row items-center gap-3 my-20 px-2 md:px-0">
          <div className="bg-baby-blue max-h-30 p-6 pr-50 flex flex-col gap-4 pixel-shadow">
            <Castle className="w-8 h-8" />
            <p className="text-sm text-gray-600">THE QUEST</p>
          </div>
          <div className="p-3 min-h-50 min-w-50 max-w-60 md:min-w-150 bg-white pixel-shadow text-[18px]">
            {projectData?.article}
          </div>
        </div>
      </section>
      <section className="p-5 mt-13">
        <div className="flex flex-col md:flex-row justify-center items-center">
          <div className="hidden md:block bg-black w-full min-h-2 max-h-2"></div>
          <p className="text-xl w-full text-center pixel-font bg-linear-to-r from-emerald-500 via-green-300 to-blue-800 bg-clip-text text-transparent">
            TOOLS IN THE INVENTORY
          </p>
          <div className="hidden md:block bg-black w-full min-h-2 max-h-2" />
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-5">
          {projectData?.tags.map((tool, index) => (
            <div
              key={index}
              className="p-5 min-h-30 max-h-30 min-w-40 max-w-40 flex flex-col bg-white pixel-shadow justify-center items-center"
            >
              <div>
                {index % 2 == 0 ? (
                  <Hammer className="w-5 h-5 text-[18px] text-[#FF86D1]" />
                ) : (
                  <Sword className="w-5 h-5 text-baby-blue" />
                )}
              </div>
              <p className="text-center text-gray-600 text-[18px]">{tool}</p>
            </div>
          ))}
        </div>
      </section>

      {projectData?.extraImage && (
        <section className="flex gap-15 flex-col items-center w-full py-20 px-6 bg-gray-50 mb-20">
          <p className="text-2xl w-full text-center pixel-font bg-linear-to-r from-blue-500 via-green-300 to-emerald-800 bg-clip-text text-transparent">
            SIGHTS FROM THE PROJECT
          </p>
          <Carousel
            className="w-full max-w-4xl h-full"
            opts={{ align: "center" }}
            orientation={projectData.mobileApp ? "horizontal" : "vertical"}
          >
            <CarouselContent className="-ml-1">
              {projectData?.extraImage.map((item, index) => (
                <CarouselItem
                  key={item}
                  className="basis-1/2 pl-4 lg:basis-1/3"
                >
                  <Card
                    className={cn(
                      "relative overflow-clip border-4 border-double border-emerald-400 ",
                      projectData?.mobileApp ? "h-120 w-50" : "w-220 h-110",
                    )}
                  >
                    <CardContent>
                      <Image
                        src={item}
                        alt={projectData.name}
                        fill
                        className="object-cover object-[0%_0%]"
                      />
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </section>
      )}
      {projectData?.githubUrl && (
        <section className="pt-5 pb-40 flex flex-col md:flex-row justify-center items-center gap-10">
          <Button
            variant={"secondary"}
            onClick={() => {
              window.open(projectData?.githubUrl);
            }}
          >
            <Github className="w-6 h-6 mr-2" />
            See the code
          </Button>
          {projectData?.demoUrl && (
            <Button
              onClick={() => {
                window.open(projectData.demoUrl);
              }}
            >
              <ExternalLink className="w-6 h-6 mr-2" />
              See the app
            </Button>
          )}
        </section>
      )}
    </main>
  );
};

export default ProjectInfo;
