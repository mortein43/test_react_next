import Image from "next/image";
import { Mail, Phone, Globe, House } from "lucide-react";
import ButtonBack from "@/components/ButtonBack";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
}

async function getUser(id: string): Promise<User | null> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export default async function UserPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) {
    return <div className="text-center mt-10">Пользователь не найден</div>;
  }

  return (
    <main className="pt-6">
      <div className="flex flex-col items-center gap-4">
        <Image
          src={`https://compania.com.ua/img/usver.png`}
          alt={user.name}
          width={100}
          height={100}
        />
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <div className="flex flex-col gap-2">
          <div className="hover:opacity-50 transition-opacity duration-300 cursor-pointer">
            <Mail className="inline-block mr-2" />
            <a className="mt-2 " href={`mailto:${user.email}`}>
              {user.email}
            </a>
          </div>
          <div className="hover:opacity-50 transition-opacity duration-300 cursor-pointer">
            <Phone className="inline-block mr-2" />
            <a className="mt-2" href={`tel:${user.phone}`}>
              {user.phone}
            </a>
          </div>
          <div className="hover:opacity-50 transition-opacity duration-300 cursor-pointer">
            <Globe className="inline-block mr-2" />
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {user.website}
            </a>
          </div>
          <address className="not-italic">
            <House className="inline-block mr-2" />
            {user.address.street}, {user.address.suite} <br />
            <span className="ml-8">
              {user.address.city}, {user.address.zipcode}
            </span>
          </address>
        </div>
        <ButtonBack />
      </div>
    </main>
  );
}
