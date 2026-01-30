import Link from "next/link";
import Container from "./ui/container";
import MainNav from "./main-nav";
import getCategories from "@/actions/get-categories";

export const revalidate = 0;

const Navbar = async () => {
  const categories = await getCategories();

  return (
    <div className="border-b">
      <Container>
        <div className="relative flex h-20 items-center justify-between">
          <Link href="/" className="ml-4 flex lg:ml-8 gap-x-2">
            <p className="font-bold text-xl">Moluxe</p>
          </Link>
          <a href='http://localhost:3000/'  
          className='p-3 px-5 bg-zinc-900 text-white font-semibold text-sm rounded-lg'>Masuk Sebagai Admin</a>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
