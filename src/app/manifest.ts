import type { MetadataRoute } from "next";
import { company } from "@/lib/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} | Homeopathic Medicine Manufacturer`,
    short_name: company.shortName,
    description: company.about,
    start_url: "/",
    display: "standalone",
    background_color: "#f7faf6",
    theme_color: "#1f5f3d",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
