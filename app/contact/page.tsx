// import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { PageHeader } from "@/components/page-header";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export const metadata = {
//   title: "Contact Us",
//   description:
//     "Get in touch with Vruksh Special School for inquiries, visits, or support.",
// };

// export default function ContactPage() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <PageHeader
//             heading="Contact Us"
//             subheading="Get in touch with Vruksh Special School for inquiries, visits, or support."
//             gradient
//           />
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-16">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             <div className="lg:col-span-2 space-y-6">
//               <Card className="border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <Send className="h-5 w-5 text-primary" />
//                     Send Us a Message
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <form className="space-y-6">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       <div className="space-y-2">
//                         <label htmlFor="name" className="text-sm font-medium">
//                           Full Name
//                         </label>
//                         <Input id="name" placeholder="Your name" />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="email" className="text-sm font-medium">
//                           Email Address
//                         </label>
//                         <Input
//                           id="email"
//                           type="email"
//                           placeholder="Your email"
//                         />
//                       </div>
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="phone" className="text-sm font-medium">
//                         Phone Number
//                       </label>
//                       <Input id="phone" placeholder="Your phone number" />
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="subject" className="text-sm font-medium">
//                         Subject
//                       </label>
//                       <Input id="subject" placeholder="Message subject" />
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="message" className="text-sm font-medium">
//                         Message
//                       </label>
//                       <Textarea
//                         id="message"
//                         placeholder="Your message"
//                         className="min-h-[150px]"
//                       />
//                     </div>
//                     <Button className="w-full group" type="submit">
//                       Send Message
//                       <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </div>

//             <div className="space-y-6">
//               <Card className="border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <MapPin className="h-5 w-5 text-primary" />
//                     Contact Information
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   <div className="flex items-start gap-4">
//                     <div className="p-2 rounded-full bg-primary/10 text-primary">
//                       <MapPin className="h-5 w-5" />
//                     </div>
//                     <div>
//                       <h3 className="font-medium">Our Location</h3>
//                       <p className="text-sm text-muted-foreground">
//                         123 Education Street, Bangalore, Karnataka, India
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-4">
//                     <div className="p-2 rounded-full bg-primary/10 text-primary">
//                       <Phone className="h-5 w-5" />
//                     </div>
//                     <div>
//                       <h3 className="font-medium">Phone Number</h3>
//                       <p className="text-sm text-muted-foreground">
//                         +91 98765 43210
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-4">
//                     <div className="p-2 rounded-full bg-primary/10 text-primary">
//                       <Mail className="h-5 w-5" />
//                     </div>
//                     <div>
//                       <h3 className="font-medium">Email Address</h3>
//                       <p className="text-sm text-muted-foreground">
//                         info@vrukshspecialschool.org
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-4">
//                     <div className="p-2 rounded-full bg-primary/10 text-primary">
//                       <Clock className="h-5 w-5" />
//                     </div>
//                     <div>
//                       <h3 className="font-medium">Working Hours</h3>
//                       <p className="text-sm text-muted-foreground">
//                         Monday - Friday: 8:00 AM - 4:00 PM
//                       </p>
//                       <p className="text-sm text-muted-foreground">
//                         Saturday: 9:00 AM - 1:00 PM
//                       </p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="border-2 border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <ArrowRight className="h-5 w-5 text-primary" />
//                     Schedule a Visit
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-sm text-muted-foreground mb-4">
//                     We welcome you to visit our school and see our facilities.
//                     Please schedule a visit in advance.
//                   </p>
//                   <Button className="w-full group">
//                     Schedule a Visit
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Button>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-16 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="rounded-lg overflow-hidden shadow-lg border">
//             <iframe
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497699.9973874144!2d77.35073573214738!3d12.95384772557775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1712861149897!5m2!1sen!2sin"
//               width="100%"
//               height="450"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               title="Vruksh Special School Location"
//               className="bg-gray-200"
//             ></iframe>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { contactContent } from "../../components/Content/contactContent";

export const metadata = contactContent.metadata;

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading={contactContent.header.heading}
            subheading={contactContent.header.subheading}
            gradient
          />
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-2 hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <contactContent.form.icon className="h-5 w-5 text-primary" />
                    {contactContent.form.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {contactContent.form.fields.map((field) => (
                        field.type !== "textarea" && (
                          <div key={field.id} className={`space-y-2 ${field.colSpan}`}>
                            <label htmlFor={field.id} className="text-sm font-medium">
                              {field.label}
                            </label>
                            <Input
                              id={field.id}
                              type={field.type}
                              placeholder={field.placeholder}
                            />
                          </div>
                        )
                      ))}
                    </div>
                    {contactContent.form.fields.map((field) => (
                      field.type === "textarea" && (
                        <div key={field.id} className="space-y-2">
                          <label htmlFor={field.id} className="text-sm font-medium">
                            {field.label}
                          </label>
                          <Textarea
                            id={field.id}
                            placeholder={field.placeholder}
                            className={`min-h-[${(field.rows ?? 6) * 25}px]`}
                            rows={field.rows ? field.rows / 25 : 6 / 25}
                          />
                        </div>
                      )
                    ))}
                    <Button className="w-full group" type="submit">
                      {contactContent.form.submitButton.text}
                      <contactContent.form.submitButton.icon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-2 hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <contactContent.contactInfo.icon className="h-5 w-5 text-primary" />
                    {contactContent.contactInfo.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactContent.contactInfo.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{item.title}</h3>
                        {Array.isArray(item.content) ? (
                          item.content.map((line, i) => (
                            <p key={i} className="text-sm text-muted-foreground">
                              {line}
                            </p>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {item.content}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <contactContent.scheduleVisit.icon className="h-5 w-5 text-primary" />
                    {contactContent.scheduleVisit.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {contactContent.scheduleVisit.description}
                  </p>
                  <Button className="w-full group">
                    {contactContent.scheduleVisit.button.text}
                    <contactContent.scheduleVisit.button.icon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="rounded-lg overflow-hidden shadow-lg border">
            <iframe
              src={contactContent.map.src}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={contactContent.map.title}
              className="bg-gray-200"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}