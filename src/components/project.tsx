"use client";
import Image from "next/image";
import Tag from "./tag";
import { Button } from "./ui/button";
import {
  Archive,
  BriefcaseBusiness,
  CalendarRangeIcon,
  ExternalLink,
  FolderKanban,
  Github,
} from "lucide-react";
import { ProjectItemProps } from "@/constants/types";
import { archivedProjects, experience, projects } from "@/constants/data";
import { useRouter } from "next/navigation";

const ProjectItem: React.FC<ProjectItemProps> = ({
  id,
  type,
  timeline,
  image,
  name,
  description,
  tags,
  demoUrl,
  githubUrl,
}) => {
  const router=useRouter();
  return (
    <div onClick={()=>{
      router.push(`/project/${id}`);
    }} className="relative hover:cursor-pointer bg-white pixel-shadow border-4 border-black overflow-hidden hover:border-purple-400 group hover:translate-y-2">
      <div className="relative h-48 overflow-hidden border-b-4 border-black">
        <Image
          src={image}
          alt={name}
          fill
          sizes="100%"
          className="object-cover relative bg-position-[50%_25%] group-hover:scale-120"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
      <div className="flex flex-col p-4 gap-3">
        <h6 className="pixel-font text-md text-black">{name}</h6>
        <div className="flex items-center">
          <CalendarRangeIcon className="w-3 h-3 inline mr-1 text-gray-500" />
          <span className="text-xs text-gray-500">{timeline}</span>
        </div>
        <span className="text-sm text-gray-600">{description}</span>
        <div className="flex flex-wrap w-87 gap-2">
          {tags.map((tag: string, index: number) => (
            <Tag key={index} size="small" text={tag} shadow={false} />
          ))}
        </div>
        {type == "personal" && (
          <div className="flex gap-2">
            {demoUrl && (
              <Button
                className="flex gap-3"
                size={"sm"}
                onClick={() => {
                  window.open(demoUrl);
                }}
              >
                <ExternalLink className="w-3 h-3" />
                <span>DEMO</span>
              </Button>
            )}
            <Button
              className="flex gap-3"
              size={"sm"}
              variant={"secondary"}
              onClick={() => {
                window.open(githubUrl);
              }}
            >
              <Github className="w-3 h-3" />
              <span>CODE</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
const Project = () => {

  return (
    <section id="project" className="flex flex-col items-center w-full py-20 px-6 bg-gray-50">
      <Tag
        text="QUEST LOG"
        className="bg-linear-to-r from-yellow-300 to-pink-300 mb-6 text-white"
      />
      <span className="text-gray-600 mb-8">
        Professional adventures and side quests
      </span>
      <div className="mb-8 flex flex-row gap-4 w-full items-center">
      <div className="pixel-shadow flex items-center justify-center bg-pink-300 p-2 border-4"><BriefcaseBusiness /></div>
      <span className="pixel-font flex items-center justify-center">
        Work Experience
      </span>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {experience.length > 0
          ? experience.map((exp) => (
              <ProjectItem
                timeline={exp.timeline}
                type={exp.type}
                id={exp.id}
                key={exp.id}
                image={exp.image}
                name={exp.name}
                description={exp.description}
                tags={exp.tags}
                demoUrl={exp.demoUrl}
                githubUrl={exp.githubUrl}
              />
            ))
          : null}
      </div>
      <div className="mb-8 flex flex-row gap-4 w-full items-center mt-8">
      <div className="pixel-shadow flex items-center justify-center bg-emerald-300 p-2 border-4"><FolderKanban /></div>
      <span className="pixel-font flex items-center justify-center">
        Side Projects
      </span>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.length > 0
          ? projects.map((project) => (
              <ProjectItem
                timeline={project.timeline}
                type={project.type}
                id={project.id}
                key={project.id}
                image={project.image}
                name={project.name}
                description={project.description}
                tags={project.tags}
                demoUrl={project.demoUrl}
                githubUrl={project.githubUrl}
              />
            ))
          : null}
      </div>
      <div className="mb-8 flex flex-row gap-4 w-full items-center mt-8">
      <div className="pixel-shadow flex items-center justify-center bg-lime-300 p-2 border-4"><Archive /></div>
      <span className="pixel-font flex items-center justify-center">
        Archived Projects
      </span>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {archivedProjects.length > 0
          ? archivedProjects.map((project) => (
              <ProjectItem
                timeline={project.timeline}
                type={project.type}
                id={project.id}
                key={project.id}
                image={project.image}
                name={project.name}
                description={project.description}
                tags={project.tags}
                demoUrl={project.demoUrl}
                githubUrl={project.githubUrl}
              />
            ))
          : null}
      </div>
    </section>
  );
};

export default Project;
