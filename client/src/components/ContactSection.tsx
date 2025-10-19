import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Calendar, ExternalLink } from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    detail: "hello@brandventures.com",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    title: "Phone",
    detail: "+91 98765 43210",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Calendar,
    title: "Schedule",
    detail: "Book a consultation",
    color: "bg-primary/10 text-primary",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to Grow Your Business?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our ecosystem of successful EdTech companies and accelerate your growth
          </p>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={index} className="text-center space-y-3" data-testid={`contact-method-${index}`}>
                    <div className={`w-14 h-14 rounded-full ${method.color} flex items-center justify-center mx-auto`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-semibold text-foreground">{method.title}</h3>
                    <p className="text-sm text-muted-foreground">{method.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center pt-4">
              <Button size="lg" variant="default" className="gap-2" data-testid="button-contact-typeform">
                Contact Us via Typeform
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
