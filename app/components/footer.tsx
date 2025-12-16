import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="text-orange-500">✺</span>
            <span>Sheffield Usrah</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Giving hope to communities worldwide through compassion and action.
          </p>
        </div>

        {/* Links */}
        <FooterColumn title="Company">
          <Link href="/about">About</Link>
          <Link href="/campaign">News</Link>
          <Link href="/contact">Contact</Link>
        </FooterColumn>

        <FooterColumn title="Support">
          <Link href="#">Donate</Link>
          <Link href="#">Volunteer</Link>
          <Link href="#">FAQ</Link>
        </FooterColumn>

        <FooterColumn title="Legal">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Service</Link>
        </FooterColumn>
      </div>

      <div className="border-t py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Sheffield Usrah Group. Powered and secured by <a
              href="https://nanocrafts.xyz"
              className="tracking-tight text-black underline"
            >
              Nanocrafts
          </a>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h4 className="font-semibold">{title}</h4>
      <div className="flex flex-col gap-2 text-sm text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
