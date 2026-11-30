
import './CuriosityIntro.css';
// import girl from '../assets/illustrations/girl-character.png';
import girl from '../assets/illustrations/girl-character.png';


export default function CuriosityIntro() {
  return (
    <div className="curiosity-intro">
      <div className="curiosity-girl">
        <img src={girl} alt="Illustrated girl with a yellow flower background" />
        <span className="intro-spark">✳</span>
      </div>

      <h2>
        Curiosity is a{/* <br /> */} useful <span>habit.</span>
      </h2>

      <p>
        I love exploring little things about
        the world. Here are a few discoveries
        worth sharing.
      </p>

      <span className="intro-caption">
        A curious mind, always.
      </span>
    </div>
  );
}
