import Image from "next/image";
import {
  Users,
  BookOpen,
  Heart,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

import {
  values,
  team,
  missionHeading,
  missionParagraphs,
  missionQuote,
  missionImage,
  coreValuesHeading,
  coreValuesDescription,
  approachHeading,
  approachDescription,
  approachCards,
  leadershipHeading,
  leadershipDescription,
} from "../../components/Content/aboutContent";

export const metadata = {
  title: "About Us",
  description:
    "Learn about our mission, values, and the dedicated team behind Vruksh Special School.",
};



export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading="About Us"
            subheading="Learn about our mission, values, and the dedicated team behind Vruksh Special School."
            gradient
          />
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                {missionHeading}
              </h2>
              <p className="text-muted-foreground mb-6">
                {missionParagraphs.map((para, index) => (
                  <span key={index}>
                    {para}
                    {index < missionParagraphs.length - 1 && <br />}
                  </span>
                ))}
              </p>
              {/* <p className="text-muted-foreground mb-6">
                {missionParagraphs.map((para, index) => (
                  <span key={index}>
                    {para}
                    {index < missionParagraphs.length - 1 && <br />}
                  </span>
                ))}
              </p> */}
              <div className="border-l-4 border-primary pl-4 italic text-muted-foreground mb-6">
               {missionQuote}
              </div>
              <Button asChild className="group">
                <a href="/programs">
                  Learn More About Our Programs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
              <Image
                {...missionImage}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                {coreValuesHeading}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {coreValuesDescription}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-2 hover:border-primary/50 transition-all duration-300 h-full"
                >
                  <CardHeader>
                    <div className="p-2 rounded-full bg-primary/10 w-fit">
                      {value.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
<div className="mb-16">
  <div className="text-center mb-12">
    <h2 className="text-3xl font-bold mb-6 text-gradient">
      {approachHeading}
    </h2>
    <p className="text-muted-foreground max-w-2xl mx-auto">
      {approachDescription}
    </p>
  </div>
  <div className="grid gap-6 lg:grid-cols-3">
    {approachCards.map((card, idx) => (
      <Card
        key={idx}
        className="border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300"
      >
        <CardHeader>
          <CardTitle className="text-gradient">{card.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">{card.description}</p>
          <ul className="space-y-2">
            {card.points.map((point, i) => (
              <li className="flex items-start gap-2" key={i}>
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    ))}
  </div>
</div>



          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                {leadershipHeading}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {leadershipDescription}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <Card
                  key={index}
                  className="border-2 hover:border-primary/50 transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-64">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{member.name}</CardTitle>
                    <p className="text-primary font-medium">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
