import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tag, Zap, Users, ArrowRight } from "lucide-react";

const companies = [
  {
    icon: Tag,
    name: "TagSkills",
    description: "Advanced skill tagging and assessment platform for enterprise learning and development programs.",
    color: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
  },
  {
    icon: Zap,
    name: "SkillsMarathon",
    description: "Gamified learning platform that transforms skill development into engaging, competitive experiences.",
    color: "bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400",
  },
  {
    icon: Users,
    name: "EduConnect",
    description: "Connecting educators, students, and institutions through innovative collaboration tools and resources.",
    color: "bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400",
  },
];

export default function PortfolioCompanies() {
  return (
    <section id="companies" className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Portfolio Companies</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Innovative ventures driving the future of education and technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {companies.map((company, index) => {
            const Icon = company.icon;
            return (
              <Card key={index} className="hover-elevate transition-all group" data-testid={`card-company-${index}`}>
                <CardContent className="p-8 space-y-4">
                  <div className={`w-16 h-16 rounded-lg ${company.color} flex items-center justify-center`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-semibold">{company.name}</h3>
                  <p className="text-muted-foreground leading-relaxed min-h-[4rem]">{company.description}</p>
                  <Button
                    variant="ghost"
                    className="text-primary hover:text-primary p-0 h-auto group-hover:gap-2 transition-all"
                    data-testid={`button-visit-${index}`}
                  >
                    Visit Website
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
