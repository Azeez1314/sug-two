import Image from "next/image";

export function DonationSection() {
  return (
    <section className="container mx-auto px-4 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT: IMAGE STACK */}
        <div className="space-y-6">
          {/* Top large image */}
          <div className="relative h-[260px] rounded-3xl overflow-hidden">
            <Image
              src="/kabah.png"
              alt="Fundraising activity"
              fill
              className="object-cover"
            />

            {/* Tags */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium">
                Fundraising
              </span>
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium">
                Charity
              </span>
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-2 gap-6">
            {/* Stats card */}
            <div className="rounded-3xl bg-orange-500 text-white p-6 flex flex-col justify-center">
              <p className="text-4xl font-bold">50%</p>
              <p className="text-sm mt-2 leading-snug">
                of kids worldwide need humanitarian support
              </p>
            </div>

            {/* Image */}
            <div className="relative h-[160px] rounded-3xl overflow-hidden">
              <Image
                src="/kabah.png"
                alt="Children smiling"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: TEXT */}
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
            Donation for the better <br /> of our future world
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            Sheffield Usrah is more than an association; it’s a movement dedicated to shaping
            a brighter future for women, children, and our planet. Through
            empowering programs, dedicated volunteers, and a global reach,
            we’re fostering positive change and hope in communities worldwide.
          </p>
        </div>

      </div>
    </section>
  );
}
