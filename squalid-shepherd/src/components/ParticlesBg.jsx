import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

export default function ParticlesBg() {
    const particlesInit = async (main) => {
      await loadFull(main);
    };
  
    return (
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: true, zIndex: -1 },
          particles: {
            number: { value: 60 },
            color: { value: "#ffffff" },
            links: {
              enable: true,
              color: "#ffffff",
              opacity: 0.2,
            },
            move: { enable: true, speed: 1 },
            opacity: { value: 0.3 },
            size: { value: 2 },
          },
          background: {
            color: "transparent",
          },
        }}
      />
    );
  }