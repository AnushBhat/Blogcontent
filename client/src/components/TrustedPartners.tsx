import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Building2, Code, BookOpen, Lightbulb } from "lucide-react";
import testimonial1 from "@assets/generated_images/Female_CEO_testimonial_photo_ebcdc16b.png";
import testimonial2 from "@assets/generated_images/Male_entrepreneur_testimonial_photo_9ad45764.png";

const partnerLogos = [
  { name: "TechCorp", icon: Building2, color: "bg-slate-900 dark:bg-slate-100" },
  { name: "EduPlatform", icon: Code, color: "bg-slate-900 dark:bg-slate-100" },
  { name: "LearnSolutions", icon: BookOpen, color: "bg-orange-600" },
  { name: "InnovateLab", icon: Lightbulb, color: "bg-purple-600" },
];

const testimonials = [
  {
    quote: "The partnership with BrandVentures transformed our lead generation. We saw a 300% increase in qualified prospects within the first quarter.",
    author: "Sarah Chen",
    role: "CEO, EdTech Solutions",
    avatar: testimonial1,
  },
  {
    quote: "Outstanding platform and support. The strategic guidance and network access have been invaluable for our growth trajectory.",
    author: "Michael Rodriguez",
    role: "Founder, SkillBoost",
    avatar: testimonial2,
  },
];

export default function TrustedPartners() {
  return (
    <section id="partners" className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Trusted Partners</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Leading companies that trust our platform
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {partnerLogos.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <Card key={index} className="hover-elevate transition-all" data-testid={`card-partner-${index}`}>
                <CardContent className="p-8 flex flex-col items-center justify-center">
                  <div className={`w-16 h-16 rounded-lg ${partner.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-center">{partner.name}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-elevate transition-all" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-8">
                <div className="space-y-4">
                  <p className="text-muted-foreground italic leading-relaxed">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4 pt-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                      <AvatarFallback>{testimonial.author.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
