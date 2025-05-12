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

export const metadata = {
  title: "About Us",
  description:
    "Learn about our mission, values, and the dedicated team behind Vruksh Special School.",
};

const values = [
  {
    icon: <Users className="h-5 w-5" />,
    title: "Inclusive Environment",
    description:
      "We create a welcoming space where every child feels valued and accepted regardless of their abilities.",
  },
  {
    icon: <BookOpen className="h-5 w-5" />,
    title: "Personalized Learning",
    description:
      "We tailor our teaching methods to meet the unique needs and learning styles of each student.",
  },
  {
    icon: <Heart className="h-5 w-5" />,
    title: "Compassionate Care",
    description:
      "We approach every child with empathy, understanding, and genuine care for their well-being.",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Excellence in Education",
    description:
      "We strive for the highest standards in special education through continuous improvement and innovation.",
  },
];

const team = [
  {
    name: "Dr. Priya Sharma",
    role: "Founder & Director",
    image: "/placeholder.svg?height=300&width=300",
    bio: "With over 20 years of experience in special education, Dr. Sharma founded Vruksh Special School with a vision to transform the lives of children with special needs.",
  },
  {
    name: "Rajesh Kumar",
    role: "Head of Academics",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Rajesh brings 15 years of expertise in curriculum development and implementation for special education programs.",
  },
  {
    name: "Dr. Anita Desai",
    role: "Chief Therapist",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Dr. Desai oversees all therapeutic services, ensuring each child receives the specialized care they need to thrive.",
  },
  {
    name: "Vikram Patel",
    role: "Community Outreach Director",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Vikram works to build partnerships with the community and raise awareness about special education needs.",
  },
];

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
                Our Mission
              </h2>
              <p className="text-muted-foreground mb-6">
                At Vruksh Special School, our mission is to provide quality
                education and therapeutic services to children with special
                needs, helping them develop their full potential in a supportive
                and nurturing environment.
              </p>
              <p className="text-muted-foreground mb-6">
                We believe that every child, regardless of their abilities,
                deserves the opportunity to learn, grow, and thrive. Our
                approach is centered on understanding each child's unique needs
                and tailoring our teaching methods accordingly.
              </p>
              <div className="border-l-4 border-primary pl-4 italic text-muted-foreground mb-6">
                "If they can't learn the way we teach, we teach the way they
                learn."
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
                src="/placeholder.svg?height=500&width=600"
                alt="Students at Vruksh Special School"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Our Core Values
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                These values guide everything we do at Vruksh Special School,
                from our teaching methods to our interactions with students,
                parents, and the community.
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
                Our Approach
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We employ a holistic approach to education that addresses the
                academic, social, emotional, and physical needs of each child.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gradient">
                    Individualized Education Plans
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    We develop personalized learning plans for each student
                    based on their unique strengths, challenges, and learning
                    styles.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Customized learning objectives</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Regular progress assessments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Adaptive teaching strategies</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gradient">
                    Therapeutic Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    We offer a range of therapeutic services to support the
                    development of essential skills and abilities.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Speech and language therapy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Occupational therapy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Physical therapy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Sensory integration activities</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-gradient">
                    Supportive Environment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    We create a nurturing and inclusive environment where
                    children feel safe, valued, and motivated to learn.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Small class sizes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Trained and compassionate staff</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Accessible facilities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>Positive reinforcement</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Our Leadership Team
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Meet the dedicated professionals who lead our school with
                passion, expertise, and a commitment to excellence.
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
