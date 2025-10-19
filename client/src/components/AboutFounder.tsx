import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase, Mic } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Executive Coach",
    description: "Empowering leaders and teams to achieve breakthrough performance and sustainable growth in competitive markets.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Briefcase,
    title: "SAP Leader",
    description: "15+ years of enterprise technology leadership, driving digital transformation across Fortune 500 companies.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Mic,
    title: "Industry Speaker",
    description: "Keynote speaker at major tech conferences, sharing insights on innovation, leadership, and business growth.",
    color: "bg-primary/10 text-primary",
  },
];

export default function AboutFounder() {
  return (
    <section id="about" className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About the Founder</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Driving innovation and growth through strategic partnerships and industry expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate transition-all" data-testid={`card-feature-${index}`}>
                <CardContent className="p-8 space-y-4">
                  <div className={`w-14 h-14 rounded-full ${feature.color} flex items-center justify-center`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
