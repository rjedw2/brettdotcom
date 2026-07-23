import type { Route } from "./+types/home";
import ContactMeButton from "../components/ContactMeButton";
import ServiceCard from "../components/ServiceCard";

import lessons from "../assets/privateLessons.jpg";
import cardinal from "../assets/cardinalEnsemble.jpg";
import cardinal2 from "../assets/cardinalEnsemble2.jpg";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Brett Osburn Music - Services" },
    { name: "description", content: "Brett Osburn Music - Services" },
  ];
}

export default function Services() {
  return (
    <div className="ServicesPage Page">
      <h1 className="ServicesTitle">Services</h1>
      <div className="ServiceCards">
        <ServiceCard
          imageSource={lessons}
          headerText="Private Lessons"
          bodyText="With one-on-one coaching, I’m available to work with students to improve technique, promote good performance habits, and help achieve musical goals in both Viola and Violin. Lessons are available in-home or during free-periods at schools in the Austin area, and scheduling is very flexible and simple."
        />
        <ServiceCard
          imageSource={cardinal2}
          headerText="Sectional Coachings"
          bodyText="Authorized to work in Lake Travis ISD schools, I can visit your school’s orchestra and work with the Viola or Violin sections independent of the rest of the orchestra to help drive excellence in the section and provide constructive feedback on playing within the larger ensemble."
        />
        <ServiceCard
          imageSource={cardinal}
          headerText="Small Ensemble Performances"
          bodyText="I have many years experience performing with the Austin Civic Orchestra, Austin Chamber Music Center, and Austin Cardinal Quartet. I’m available to book as an individual contributor to an existing ensemble or through the Austin-based Cardinal Quartet."
        />
      </div>
      <ContactMeButton />
    </div>
  );
}
