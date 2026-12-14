import { AppLink } from "@rukh/coworker-ui/router";
import { homeNavItems } from "../data/home.data";
import { homeNavLinkClass } from "../constants/home.constants";

export function HomeNavigation() {
  return (
    <nav
      className="rukh-home-nav ml-auto flex min-w-0 items-center justify-center gap-[clamp(16px,2.5vw,34px)] max-[980px]:order-4 max-[980px]:ml-0 max-[980px]:w-full max-[980px]:max-w-full max-[980px]:flex-[0_0_100%] max-[980px]:justify-start max-[980px]:overflow-x-auto max-[980px]:pt-0 max-[980px]:pr-0 max-[980px]:pb-3 max-[980px]:pl-[47px] max-[620px]:[scrollbar-width:none] max-[620px]:gap-[18px] max-[620px]:pb-[11px] max-[620px]:pl-0 max-[380px]:gap-[13px] max-[620px]:[&::-webkit-scrollbar]:hidden"
      aria-label="Workspace navigation"
    >
      {homeNavItems.map((item) => (
        <AppLink key={item.href} className={homeNavLinkClass} href={item.href}>
          {item.label}
        </AppLink>
      ))}
    </nav>
  );
}
