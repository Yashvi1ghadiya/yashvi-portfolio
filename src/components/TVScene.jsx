
import { useEffect, useState } from 'react';
import './TVScene.css';

const channels = [
  {
    number: '01',
    name: 'ANIME',
    image: '/images/tv-channels/anime.jpg',
    note: 'just one more episode...',
    description: 'A world beyond imagination.'
  },
  {
    number: '02',
    name: 'FORMULA 1',
    image: '/images/tv-channels/f1.jpg',
    note: 'lights out & away we go!',
    description: 'Speed, strategy and adrenaline.'
  },
  {
    number: '03',
    name: 'CRICKET',
    image: '/images/tv-channels/cricket.jpg',
    note: 'it is never just a game!',
    description: 'Every ball tells a story.'
  },
  {
    number: '04',
    name: 'TENNIS',
    image: '/images/tv-channels/tennis.jpg',
    note: 'game, set, repeat!',
    description: 'A little competition never hurts.'
  },
  {
    number: '05',
    name: 'MOUNTAINS',
    image: '/images/tv-channels/mountains.jpg',
    note: 'somewhere between mountains and dreams...',
    description: 'The places I dream of exploring.'
  },
  {
    number: '06',
    name: 'DISCOVERIES',
    image: '/images/tv-channels/discoveries.jpg',
    note: 'always curious about something!',
    description: 'There is always something new to learn.'
  }
];

export default function TVScene() {
  const [activeChannel, setActiveChannel] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const channel = channels[activeChannel];

  const changeChannel = (direction) => {
    setIsChanging(true);

    setTimeout(() => {
      setActiveChannel((current) =>
        (current + direction + channels.length) % channels.length
      );
      setIsChanging(false);
    }, 250);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveChannel((current) => (current + 1) % channels.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="tv-scene">
      <div className="tv-content">

        {/* Top heading */}
        {/* <div className="tv-topline">
          <span>03 / BEYOND THE CODE</span>
          <span>LIFE · INTERESTS · LITTLE JOYS</span>
        </div> */}

        {/* TV illustration */}
        <div className="tv-stage">

          {/* Handwritten annotations */}
          <div className="tv-note tv-note-left">
            a little bit
            <br />
            of everything!
          </div>

          <div className="tv-note tv-note-right">
            currently
            <br />
            obsessed with...
          </div>

          {/* Decorative arrows */}
          <svg
            className="tv-arrows"
            viewBox="0 0 600 440"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M95 100 Q140 65 180 130"
              stroke="#514879"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M168 120 L180 130 L182 114"
              stroke="#514879"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <path
              d="M490 130 Q530 170 475 210"
              stroke="#514879"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M477 195 L475 210 L490 205"
              stroke="#514879"
              // stroke="#350ceb"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          {/* TV frame and screen */}
          {/* <div className="tv-wrapper">

            <div className={`tv-screen ${isChanging ? 'screen-changing' : ''}`}>
              <img
                key={channel.image}
                src={channel.image}
                alt={`${channel.name} channel`}
                className="channel-image"
              />

              <div className="screen-overlay">
                <span>CH {channel.number}</span>
                <span className="on-air">● ON AIR</span>
              </div>

              <div className="screen-label">
                {channel.name}
              </div>
            </div>

            <img
              src="/images/vintage-tv.jpg"
              alt="Vintage television illustration"
              className="tv-frame"
            />

          </div> */}


            <div className="tv-wrapper">
                {/* Vintage TV frame on top */}
                <img
                    src="/images/vintage-tv.jpg"
                    alt="Vintage television"
                    className="tv-frame"
                />


                {/* Channel playing inside the TV */}
                <div className={`tv-screen ${isChanging ? 'screen-changing' : ''}`}>
                    <img
                    key={channel.image}
                    src={channel.image}
                    alt={channel.name}
                    className="channel-image"
                    />

                    <div className="screen-overlay">
                    <span>CH {channel.number}</span>
                    <span className="on-air">● ON AIR</span>
                    </div>

                    <div className="screen-label">
                    {channel.name}
                    </div>
                </div>

                
                
            </div>


          {/* Channel controls */}
          <div className="tv-controls">
            <button
              className="tv-control-button"
              onClick={() => changeChannel(-1)}
              aria-label="Previous channel"
            >
              ←
            </button>

            <div className="tv-channel-info">
              <span>CHANNEL {channel.number} / 06</span>
              <strong>{channel.name}</strong>
            </div>

            <button
              className="tv-control-button"
              onClick={() => changeChannel(1)}
              aria-label="Next channel"
            >
              →
            </button>
          </div>

        </div>

        {/* Tagline */}
        <div className="tv-tagline">
          A little bit of everything I love <span>♡</span>
        </div>

        <p className="tv-caption">
          different interests, endless curiosity.
        </p>

        {/* Footer */}
        {/* <div className="tv-footer">
          <span>TURN UP THE VOLUME</span>
          <span>CHANGE CHANNEL →</span>
        </div> */}

      </div>
    </section>
  );
}
