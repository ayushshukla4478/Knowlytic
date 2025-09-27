import { cn } from "@/lib/utils";
import NavBar, { NavVariant } from "@/components/NavBar";
import { PropsWithChildren } from "react";

const LayoutComponent = ({ children, variant = "app" }: PropsWithChildren<{ variant?: NavVariant }>) => {
  return (
    <div className={cn("min-h-screen bg-background text-foreground")}>
      <NavBar variant={variant} />
      <main>{children}</main>
    </div>
  );
};

export default LayoutComponent;
