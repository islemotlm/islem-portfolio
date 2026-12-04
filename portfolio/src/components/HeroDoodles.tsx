import "./HeroDoodles.css"

function HeroDoodles() {
  return (
    <div className="mgn-hero-effects" aria-hidden="true">
      <span className="mgn-hero-glow mgn-hero-glow--blue" />
      <span className="mgn-hero-glow mgn-hero-glow--violet" />
      <svg className="mgn-hero-doodles" viewBox="0 0 1000 380" preserveAspectRatio="none">
        <g className="mgn-hero-doodle-float mgn-hero-doodle-float--left">
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M113 126C88 112 75 94 79 75M71 88L79 74L90 82" />
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M104 52L108 65L120 69L108 73L104 86L100 73L88 69L100 65Z" />
          <circle className="mgn-hero-doodle-stroke" pathLength={1} cx="68" cy="145" r="5" />
        </g>
        <g className="mgn-hero-doodle-float mgn-hero-doodle-float--right">
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M884 126C907 108 916 88 907 70M896 80L907 68L918 78" />
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M912 153L916 166L928 170L916 174L912 187L908 174L896 170L908 166Z" />
          <circle className="mgn-hero-doodle-stroke" pathLength={1} cx="936" cy="128" r="4.5" />
        </g>
        <g className="mgn-hero-doodle-float mgn-hero-doodle-float--lower">
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M138 222C151 206 165 205 177 218C187 230 198 229 206 216" />
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M856 226C870 211 882 211 892 222C902 233 914 232 924 218" />
          <path className="mgn-hero-doodle-stroke" pathLength={1} d="M130 186C139 181 148 181 157 185M843 190C852 185 862 185 871 190" />
        </g>
      </svg>
    </div>
  )
}

export default HeroDoodles
