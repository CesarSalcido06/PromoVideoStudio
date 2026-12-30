import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { Storefront, Heart, WhatsappLogo } from "@phosphor-icons/react";
import { loadFont as loadHeadline } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadBody } from "@remotion/google-fonts/Inter";

const { fontFamily: headlineFont } = loadHeadline("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadBody("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

const CREAM = "#FBF2E3";
const TERRACOTTA = "#C1612F";
const INK = "#3B2A21";

const SCENES = [
  { from: 0, duration: 128 },
  { from: 128, duration: 166 },
  { from: 294, duration: 128 },
];

const FadeScale: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const opacity = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div style={{ opacity, transform: `scale(${0.9 + scale * 0.1})`, textAlign: "center" }}>
      {children}
    </div>
  );
};

const IconBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      width: 140,
      height: 140,
      borderRadius: 32,
      background: TERRACOTTA,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 48,
      boxShadow: "0 12px 30px rgba(193,97,47,0.35)",
    }}
  >
    {children}
  </div>
);

export const DemoPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <Audio src={staticFile("demo/narration.mp3")} />
      <Audio src={staticFile("demo/music.mp3")} volume={0.1} />

      <Sequence from={SCENES[0].from} durationInFrames={SCENES[0].duration}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 80 }}>
          <FadeScale durationInFrames={SCENES[0].duration}>
            <IconBadge>
              <Storefront size={72} color={CREAM} weight="fill" />
            </IconBadge>
            <div
              style={{
                fontFamily: headlineFont,
                fontSize: 76,
                color: INK,
                lineHeight: 1.15,
                fontWeight: 600,
              }}
            >
              ¿Buscas el pan
              <br />
              recién horneado que
              <br />
              te recuerda a casa?
            </div>
          </FadeScale>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES[1].from} durationInFrames={SCENES[1].duration}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 80 }}>
          <FadeScale durationInFrames={SCENES[1].duration}>
            <IconBadge>
              <Heart size={72} color={CREAM} weight="fill" />
            </IconBadge>
            <div
              style={{
                fontFamily: headlineFont,
                fontSize: 64,
                color: TERRACOTTA,
                lineHeight: 1.2,
                fontWeight: 700,
                marginBottom: 24,
              }}
            >
              Panadería
              <br />
              Dulce Aurora
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 36,
                color: INK,
                lineHeight: 1.4,
                maxWidth: 780,
              }}
            >
              Horneamos cada mañana, con ingredientes reales y mucho cariño.
            </div>
          </FadeScale>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES[2].from} durationInFrames={SCENES[2].duration}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 80 }}>
          <FadeScale durationInFrames={SCENES[2].duration}>
            <IconBadge>
              <WhatsappLogo size={72} color={CREAM} weight="fill" />
            </IconBadge>
            <div
              style={{
                fontFamily: headlineFont,
                fontSize: 60,
                color: INK,
                lineHeight: 1.25,
                fontWeight: 600,
                marginBottom: 40,
              }}
            >
              Visítanos hoy o
              <br />
              escríbenos por WhatsApp
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 32,
                color: "#fff",
                background: "#25D366",
                padding: "20px 48px",
                borderRadius: 999,
                fontWeight: 600,
              }}
            >
              Pedido especial
            </div>
          </FadeScale>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={422} durationInFrames={88}>
        <AbsoluteFill
          style={{
            backgroundColor: TERRACOTTA,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FadeScale durationInFrames={88}>
            <div
              style={{
                fontFamily: headlineFont,
                fontSize: 80,
                color: CREAM,
                fontWeight: 700,
              }}
            >
              Dulce Aurora
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 30,
                color: CREAM,
                opacity: 0.85,
                marginTop: 16,
                letterSpacing: 2,
              }}
            >
              PANADERÍA ARTESANAL
            </div>
          </FadeScale>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
