import Image from "next/image";
import { Button } from "@/app/components/ui/button";

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Giving <span className="text-orange-500">Hope</span>, <br />
            Creating Impact
          </h1>

          <p className="text-muted-foreground max-w-lg">
            Be a part of something great. We are utterly dedicated to giving hope
            to those in need, creating a lasting impact for them.
          </p>

          <div className="flex gap-4">
            <Button className="rounded-full bg-orange-500 hover:bg-orange-600">
              Donate Now
            </Button>
            <Button variant="link" className="text-foreground">
              Learn More
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="relative w-full h-[300px] md:h-[420px] rounded-2xl overflow-hidden">
          <Image
            src="/kabah.png"
            alt="Children smiling together"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <Stat value="£1k+" label="Fund Raised" />
        <Stat value="50+" label="Dedicated Volunteers" />
        <Stat value="100%" label="Delivered Donations" />
        <Stat value="2K" label="Charity Participation" />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="space-y-1">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
