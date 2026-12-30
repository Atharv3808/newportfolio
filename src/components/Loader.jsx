import RaceCar from './RaceCar.jsx';

// Curtain loader: the race car pushes the black curtain right to reveal
// ATHARV / SHINDE, holds, then the name panel slides down (CSS choreography
// in styles.css; App.jsx handles skip, timing and removal).
export default function Loader({ done }) {
  return (
    <div id="loader" aria-hidden="true" className={done ? 'done' : undefined}>
      <div className="loader-panel">
        <p className="loader-name"><span className="ln ln-1"><span>A</span><span>T</span><span>H</span><span>A</span><span>R</span><span>V</span></span><span className="ln ln-2"><span>S</span><span>H</span><span>I</span><span>N</span><span>D</span><span>E</span><span className="dot-end">.</span></span></p>
        <p className="loader-role"><span className="prompt">&gt;_</span> AI Engineer</p>
      </div>
      <div className="loader-curtain">
        <div className="loader-car"><div className="loader-car-strain">
          <RaceCar variant="Loader" />
        </div></div>
      </div>
    </div>
  );
}
