import { useState, useMemo } from "react";
import React from "react";
import Image from "next/image";
import Snowfall from "react-snowfall";
interface Theme {
  buttonIcon: string;
  background: string | React.CSSProperties;
  snowfall: {
    images?: string[];
    color?: string;
    snowflakeCount?: number;
    radius?: [number, number];
    speed?: [number, number];
    wind?: [number, number];
  };
}

interface SeasonSwitcherProps {
  themes: Theme[];
  defaultTheme?: number;
}

const SeasonSwitcher = (props: SeasonSwitcherProps) => {
  const [activeIndex, setActiveIndex] = useState(props.defaultTheme ?? 0);
  const theme = props.themes[activeIndex];
  const snowfallImageArray = useMemo(() => {
    if (typeof document === "undefined") return [];
    return (theme.snowfall.images ?? []).map((img) => {
      const imgElement = document.createElement("img");
      imgElement.src = img;
      return imgElement;
    });
  }, [theme.snowfall.images]);

  const backgroundStyle: React.CSSProperties =
    typeof theme.background === "string"
      ? {
          backgroundImage: `url(${theme.background})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }
      : theme.background;

  return (
    <div
      style={{
        ...backgroundStyle,
        height: "100vh",
        width: "100vw",
      }}
    >
      <Snowfall
        images={snowfallImageArray}
        snowflakeCount={theme.snowfall.snowflakeCount ?? 150}
        radius={theme.snowfall.radius ?? [0.5, 3.0]}
        speed={theme.snowfall.speed ?? [1, 3]}
        wind={theme.snowfall.wind ?? [-0.5, 2]}
      />
      {/* Button div */}
      <div className="fixed bottom-0 flex justify-center w-full">
        {props.themes.map((t, idx) => {
          return (
            <button key={idx} onClick={() => setActiveIndex(idx)}>
              <Image
                src={t.buttonIcon}
                alt=""
                width={200}
                height={200}
                className="w-50 h-50 object-contain"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SeasonSwitcher;
