import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSans } from "@remotion/google-fonts/Roboto";

const { fontFamily: monoFont } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
const { fontFamily: sansFont } = loadSans("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const BG = "#0D1117";
const ACCENT = "#3FE0A5";
const TEXT = "#E6EDF3";
const DIM = "#8B949E";

const FadeIn: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  const opacity = interpolate(
    frame,
    [0, 14, durationInFrames - 12, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div style={{ opacity, transform: `translateY(${(1 - rise) * 24}px)`, width: "100%" }}>
      {children}
    </div>
  );
};

const ImageCard: React.FC<{ src: string }> = ({ src }) => (
  <div
    style={{
      width: "100%",
      borderRadius: 20,
      overflow: "hidden",
      border: `2px solid ${ACCENT}44`,
      boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
    }}
  >
    <Img src={src} style={{ width: "100%", display: "block" }} />
  </div>
);

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontFamily: monoFont,
      fontSize: 28,
      color: ACCENT,
      letterSpacing: 1,
      marginBottom: 20,
    }}
  >
    {children}
  </div>
);

const Headline: React.FC<{ children: React.ReactNode; size?: number }> = ({
  children,
  size = 54,
}) => (
  <div
    style={{
      fontFamily: sansFont,
      fontWeight: 700,
      fontSize: size,
      color: TEXT,
      lineHeight: 1.2,
      marginBottom: 32,
    }}
  >
    {children}
  </div>
);

const SCENE_B_IMAGES = [
  { src: "senior-demo/miffy-photos-vs-model.jpg", from: 137, duration: 76 },
  { src: "senior-demo/taxi-photos-vs-model.jpg", from: 213, duration: 76 },
  { src: "senior-demo/water-bottle-before-after.png", from: 289, duration: 76 },
];

export const SeniorProjectDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("senior-demo/narration.mp3")} />

      {/* Scene A: hook, 0-137 */}
      <Sequence from={0} durationInFrames={137}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 72 }}>
          <FadeIn durationInFrames={137}>
            <Tag>{"> photo-to-game-asset-pipeline"}</Tag>
            <Headline>Take a photo on your phone.{"\n"}Get back a real 3D model.</Headline>
            <ImageCard src={staticFile("senior-demo/bottle-with-photos.jpg")} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      {/* Scene B: examples, 137-365, image cycles every 76f — headline + image together per beat */}
      {SCENE_B_IMAGES.map((img, i) => (
        <Sequence key={img.src} from={img.from} durationInFrames={img.duration}>
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 72 }}>
            <FadeIn durationInFrames={img.duration}>
              <Tag>{`02 — ${["a figurine", "a toy taxi", "a water bottle"][i]}`}</Tag>
              <Headline size={46}>
                A figurine. A toy taxi.{"\n"}A water bottle.
              </Headline>
              <ImageCard src={staticFile(img.src)} />
            </FadeIn>
          </AbsoluteFill>
        </Sequence>
      ))}

      {/* Scene C: growth, 365-513 */}
      <Sequence from={365} durationInFrames={148}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 72 }}>
          <FadeIn durationInFrames={148}>
            <Tag>{"03 — every week, sharper"}</Tag>
            <Headline size={44}>
              Cleaner scans. Tighter meshes.{"\n"}Better rigs.
            </Headline>
            <ImageCard src={staticFile("senior-demo/teardrop-before-after.png")} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      {/* Scene D: results + credit, 513-764 */}
      <Sequence from={513} durationInFrames={251}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 72 }}>
          <FadeIn durationInFrames={251}>
            <Tag>{"04 — photo-to-game-asset-pipeline"}</Tag>
            <Headline size={50}>
              Built by Cesar Salcido O'Ferra{"\n"}and Daniel Silvas
            </Headline>
            <div style={{ fontFamily: sansFont, fontSize: 30, color: DIM, lineHeight: 1.5 }}>
              CSUN Senior Project — Fall 2026
            </div>
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      {/* Outro: CTA card, 764-809 */}
      <Sequence from={764} durationInFrames={45}>
        <AbsoluteFill
          style={{
            backgroundColor: ACCENT,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FadeIn durationInFrames={45}>
            <div
              style={{
                fontFamily: monoFont,
                fontWeight: 700,
                fontSize: 44,
                color: BG,
                textAlign: "center",
                marginBottom: 20,
              }}
            >
              Try it live
            </div>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 32,
                color: BG,
                textAlign: "center",
                opacity: 0.85,
              }}
            >
              senior-project-7c405.web.app/capture
            </div>
          </FadeIn>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
