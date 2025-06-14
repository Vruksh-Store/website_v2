import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  hero,
  about,
  programs,
  facilities,
  gallery,
  events,
  testimonials,
  contact
} from "../components/Content/homeContent";
import {User as UserIcon} from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 z-0" />
          <div className="container relative z-10 py-24 md:py-32">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
  {hero.title}
</h1>
<p className="text-2xl font-bold tracking-tight sm:text-lg md:text-xl">
  {hero.subtitle}
</p>

                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  {hero.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  {hero.buttons.map((button, index) => (
                    <Button
                      key={index}
                      size="lg"
                      variant={button.variant as
                        | "default"
                        | "outline"
                        | "link"
                        | "destructive"
                        | "secondary"
                        | "ghost"
                        | undefined}
                    >
                      {button.text}
                      {button.icon && <button.icon className="ml-2 h-4 w-4" />}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
               <Image
  src={hero.image.src}
  alt={hero.image.alt}
  width={hero.image.width}
  height={hero.image.height}
  className="aspect-video object-cover w-full rounded-xl transition-transform hover:scale-105 hover:shadow-lg border border-black border-2"
  priority
/>

              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {about.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {about.description}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {about.values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4 text-black">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
           {/* Detailed Description Section */}
    <div className="mt-12 max-w-4xl mx-auto text-center 
    ">
      {about.detailedDescription.map((paragraph, idx) => (
        <p key={idx} className="mb-4 text-muted-foreground">
          {paragraph}
        </p>
      ))}
    </div>
  </div>
</section>

        {/* Programs Section */}
        <section id="programs" className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {programs.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {programs.description}
              </p>
            </div>
            <Tabs defaultValue={programs.tabs[0].value} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                {programs.tabs.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {programs.tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value} className="mt-6">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-semibold mb-4">{tab.title}</h3>
                      <p className="text-muted-foreground mb-4">{tab.description}</p>
                      <ul className="space-y-2">
                        {tab.points.map((point, index) => (
                          <li key={index} className="flex items-start">
                            <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="mt-6">Learn More</Button>
                    </div>
                  <div className="relative rounded-2xl overflow-hidden shadow-md h-100 w-full">
  <Image
    src={tab.image.src}
    alt={tab.image.alt}
    width={tab.image.width}
    height={tab.image.height}
    className="object-cover rounded-2xl w-full h-full border-white border-3"
  />
</div>


                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {facilities.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {facilities.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facilities.items.map((facility, index) => (
                <Card key={index} className="overflow-hidden">
                  <Image
                    src={facility.image.src}
                    alt={facility.image.alt}
                    width={facility.image.width}
                    height={facility.image.height}
                    className="w-full object-cover h-48"
                  />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{facility.title}</h3>
                    <p className="text-muted-foreground">
                      {facility.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {gallery.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {gallery.description}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.images.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Link href="/gallery">
                <Button variant="outline">View More Photos</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {events.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {events.description}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {events.items.map((event, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
                        <span className="text-xl font-bold">{event.date.day}</span>
                        <span className="text-sm">{event.date.month}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{event.title}</h3>
                        <div className="flex items-center text-muted-foreground text-sm mt-1">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {event.description}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{event.location}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Button variant="outline">View All Events</Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-r from-teal-500/10 to-emerald-500/10">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {testimonials.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {testimonials.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.items.map((testimonial, index) => (
                <Card key={index} className="bg-background/80 backdrop-blur">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center mb-4">
                      <div className="relative w-16 h-16 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
  <UserIcon className="w-8 h-8 text-gray-900" />
</div>
                        <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-teal-700"
                          >
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                          </svg>
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                    <p className="text-muted-foreground italic">
                      "{testimonial.quote}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {contact.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {contact.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <div className="grid gap-6">
                  {contact.info.map((info, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="rounded-full bg-teal-100 text-black p-3 mt-1">
                            {info.icon}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold mb-1">
                              {info.title}
                            </h3>
                            <p className="text-muted-foreground whitespace-pre-line">
                              {info.content}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Send Us a Message
                  </h3>
                  <form className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      {contact.form.fields.slice(0, 2).map((field) => (
                        <div key={field.id} className="space-y-2">
                          <label htmlFor={field.id} className="text-sm font-medium">
                            {field.label}
                          </label>
                          <input
                            id={field.id}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                      ))}
                    </div>
                    {contact.form.fields.slice(2).map((field) => (
                      <div key={field.id} className="space-y-2">
                        <label htmlFor={field.id} className="text-sm font-medium">
                          {field.label}
                        </label>
                        <input
                          id={field.id}
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full p-2 rounded-md border border-input bg-background"
                        />
                      </div>
                    ))}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">
                        Subject
                      </label>
                      <select
                        id="subject"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      >
                        {contact.form.options.map((option, index) => (
                          <option key={index} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <textarea
                        id="message"
                        placeholder="Your message"
                        rows={4}
                        className="w-full p-2 rounded-md border border-input bg-background"
                      ></textarea>
                    </div>
                    <Button className="w-full">Send Message</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}