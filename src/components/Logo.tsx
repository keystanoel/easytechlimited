import logo from "@/assets/logo.webp";

const Logo = ({ className = "h-8 w-auto" }: { className?: string }) => (
  <img src={logo} alt="EasyTech" width={480} height={109} className={className} />
);

export default Logo;
