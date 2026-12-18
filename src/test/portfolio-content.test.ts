import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import content from "@/portfolio/shared/content.json";

describe("Portfolio downloads and projects", () => {
  it("provides a valid downloadable CV PDF in public/", () => {
    const cvFile = path.resolve(process.cwd(), "public/CV_Dethan_Eymart_Siahaan.pdf");
    expect(fs.existsSync(cvFile)).toBe(true);
    expect(fs.statSync(cvFile).size).toBeGreaterThan(100);
  });

  it("links the TerraPin project to the supplied live site and local image", () => {
    const project = content.projects.find((item) => item.id === "terrapin");
    const imgFile = path.resolve(process.cwd(), "public", project?.image.replace(/^\//, "") || "");

    expect(project?.url).toBe("https://terrapin-env.vercel.app/");
    expect(project?.image).toBe("/images/project-terrapin.png");
    expect(fs.existsSync(imgFile)).toBe(true);
    expect(fs.statSync(imgFile).size).toBeGreaterThan(100);
  });

  it("includes the Tuntas project with the supplied live site and local image", () => {
    const project = content.projects.find((item) => item.id === "tuntas");
    const imgFile = path.resolve(process.cwd(), "public", project?.image.replace(/^\//, "") || "");

    expect(project?.title).toBe("Tuntas");
    expect(project?.url).toBe("https://tuntas-list.vercel.app/");
    expect(project?.image).toBe("/images/project-tuntas.png");
    expect(fs.existsSync(imgFile)).toBe(true);
    expect(fs.statSync(imgFile).size).toBeGreaterThan(100);
  });
});
