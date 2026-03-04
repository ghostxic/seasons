"use client";
import SeasonSwitcher from "@/components/SeasonSwitcher";

export default function Home() {
  // fall, winter, spring, summer
  const themes = [
    {
      buttonIcon: "/leaf.png",
      background: "/fall-background.jpg",
      // background: { background: "#282c34" },
      snowfall: {
        images: ["/leaf.png"],
        snowflakeCount: 100,
        radius: [50, 100] as [number, number],
      },
    },
    {
      buttonIcon: "/snowflake.webp",
      background: "/winter-background.webp",
      // background: { background: "#282c34" },
      snowfall: {
        images: ["/snowflake.webp"],
        snowflakeCount: 40,
        speed: [0.5, 1.5] as [number, number],
        wind: [0, 1] as [number, number],
        radius: [50, 100] as [number, number],
      },
    },
    {
      buttonIcon: "/cherry-blossom.jpg",
      background: "/spring-background.jpg",
      snowfall: {
        images: ["/cherry-blossom.jpg"],
        snowflakeCount: 80,
        speed: [0.5, 1.5] as [number, number],
        wind: [-0.5, 1] as [number, number],
        radius: [50, 100] as [number, number],
      },
    },
    {
      buttonIcon: "/heat.png",
      background: "/summer-background.jpg",
      snowfall: {
        images: ["/heat.png"],
        snowflakeCount: 80,
        speed: [0.5, 1.5] as [number, number],
        wind: [-0.5, 1] as [number, number],
        radius: [50, 100] as [number, number],
      },
    },
  ];
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "#282c34",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <SeasonSwitcher themes={themes} defaultTheme={0} />
    </div>
  );
}
