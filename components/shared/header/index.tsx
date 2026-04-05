import MenuPage from "@/components/shared/header/menu";
import { APP_NAME } from "@/lib/constant";
import logo from "@/public/images/logo.svg";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <div>
      <div className="wrapper flex-between border-b border-slate-100">
        <div className="flex-start">
          <Link href="/">
            <Image
              src={logo}
              alt={`${APP_NAME} logo`}
              width={48}
              height={48}
              priority={true}
            />
          </Link>
          <span className="flex-start md:block hidden h3-bold ml-2">
            {APP_NAME}
          </span>
        </div>

        <div className="flex-start space-x-2">
          <MenuPage />
        </div>
      </div>
    </div>
  );
};
export default Header;
