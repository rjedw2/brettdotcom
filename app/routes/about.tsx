import type { Route } from "./+types/home";
import headshot from "../assets/headshot.jpg";
import cardinal from "../assets/cardinalEnsemble.jpg";
import lois from "../assets/acoLoisFinalConcert.jpg";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Brett Osburn Music - About" },
    { name: "description", content: "Brett Osburn Music - about" },
  ];
}

export default function About() {
  return (
    <div className="AboutPage Page">
      <div className="AboutTextSection">
        <span className="AboutTitleBlock">So who am I?</span>
        <span className="AboutSummaryBlock">
          I’m a classically trained musician with a degree in Viola Performance
          and nearly a decade of experience performing in the Austin area.
        </span>
        <span className="AboutText">
          I started out playing Viola in middle school orchestra in Lewisville,
          Tx. From there I attended Texas Tech University (Lubbock) and obtained
          a Chemical Engineering degree, followed by Baldwin Wallace
          Conservatory (Cleveland) where I obtained my Viola Performance degree.
          After moving to Austin for work as a laboratory chemist, I found the{" "}
          <a
            href="https://www.austincivicorchestra.org"
            target="_blank"
            rel="noreferrer"
          >
            Austin Civic Orchestra
          </a>{" "}
          and quickly joined in 2015. Since then I’ve also attended several
          semesters at the{" "}
          <a
            href="https://austinchambermusic.org/adult/"
            target="_blank"
            rel="noreferrer"
          >
            Austin Chamber Music Center’s Adult Academy
          </a>
          , and it’s there I met the other extremely talented performers with
          whom I’d later form the{" "}
          <a
            href="https://austincardinalquartet.wordpress.com/"
            target="_blank"
            rel="noreferrer"
          >
            Cardinal Ensemble
          </a>
          !
          <br />
          <br />I am currently the Assistant Principal Viola and President of
          the Board of the ACO. Music is my full-time passion, and I am
          committed to contributing to the Austin classical music community and
          passing on the skills I’ve learned to the next generation.
        </span>
      </div>
      <div className="AboutPictureSection">
        <img
          src={headshot}
          className="AboutPicture"
          alt="Brett Osburn playing viola"
        />
        <img
          src={cardinal}
          className="AboutPicture"
          alt="Cardinal Ensemble playing at the ACO chamber concert on 4/1/2023"
        />
        <img
          src={lois}
          className="AboutPicture"
          alt="Brett presenting Dr. Lois Ferrari with a Conductor Emeritus certificate at her final concert with the ACO on 5/20/2023"
        />
      </div>
    </div>
  );
}
