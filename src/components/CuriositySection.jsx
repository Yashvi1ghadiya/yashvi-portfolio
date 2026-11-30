
import { useEffect, useState } from 'react';

import CuriosityIntro from './CuriosityIntro';
import AsciiArtwork from './AsciiArtwork';
import CraftScene from './CraftScene';
import TVScene from './TVScene';

import './CuriositySection.css';

const scenes = [
  AsciiArtwork,
  CraftScene,
  TVScene,
];

export default function CuriositySection() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % scenes.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const ActiveScene = scenes[activeScene];

  return (
    <section className="curiosity-layout" id="curiosity">

      {/* LEFT SIDE - Always visible */}
      <div className="curiosity-left">
        <CuriosityIntro />
      </div>

      {/* RIGHT SIDE - Changes every 5 seconds */}
      <div className="curiosity-right">
        <div className="scene-container" key={activeScene}>
          <ActiveScene />
        </div>
      </div>

    </section>
  );
}











// import CuriosityIntro from './CuriosityIntro';

// import AsciiArtwork from './AsciiArtwork';
// import './CuriositySection.css';
// import CraftScene from './CraftScene';
// import TVScene from './TVScene';

// export default function CuriositySection() {
//   return (
//     <section className="curiosity-layout" id="curiosity">
//       <CuriosityIntro />
      
//       <AsciiArtwork/>
//       <CraftScene />
//       <TVScene />
//     </section>
//   );
// }
