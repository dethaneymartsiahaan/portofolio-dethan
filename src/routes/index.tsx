import { createFileRoute } from "@tanstack/react-router";
import App from "../portfolio/App";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Dethan Eymart Siahaan - Full-Stack Web Developer" },
      {
        name: "description",
        content:
          "Portofolio Dethan Eymart Siahaan, mahasiswa Sistem Informasi Universitas Sriwijaya dan full-stack web developer.",
      },
      { property: "og:title", content: "Dethan Eymart Siahaan - Full-Stack Web Developer" },
      {
        property: "og:description",
        content: "Mahasiswa Sistem Informasi UNSRI | Full-Stack Web Developer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: App,
});
