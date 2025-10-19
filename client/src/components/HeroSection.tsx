import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UserCircle } from "lucide-react";
import profileImage from "@assets/generated_images/Professional_executive_headshot_photo_b62b843e.png";

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24 lg:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="flex-1 text-center md:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                Building the Future
                <br />
                of <span className="text-primary">EdTech</span>
                <br />
                <span className="text-primary">Partnerships</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                SAP Leader, Coach & Speaker connecting innovative brands with growth opportunities. Join our ecosystem of forward-thinking companies.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" variant="default" data-testid="button-hero-join">
                Join as Partner
              </Button>
              <Button size="lg" variant="outline" data-testid="button-hero-learn">
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-foreground" data-testid="text-stat-companies">50+</div>
                <div className="text-sm text-muted-foreground mt-1">Partner Companies</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-foreground" data-testid="text-stat-leads">10K+</div>
                <div className="text-sm text-muted-foreground mt-1">Leads Generated</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-foreground" data-testid="text-stat-success">95%</div>
                <div className="text-sm text-muted-foreground mt-1">Success Rate</div>
              </Card>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-xl">
                <img
                  src={profileImage}
                  alt="Founder"
                  className="w-full h-full object-cover"
                  data-testid="img-founder"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <UserCircle className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
