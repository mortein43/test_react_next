"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
          throw new Error("Не удалось загрузить список пользователей");
        }
        const data = await response.json();
        setUsers(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Произошла неизвестная ошибка");
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchUsers();
  }, []);
  if (isLoading) {
    return (
      <div className="text-center mt-10">
        <div className="w-16 h-16 border-4 border-fuchsia-900 border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center mt-10 text-red-600">{error}</div>;
  }
  return (
    <main className="flex flex-col justify-center items-center gap-5">
      <h1 className="text-center text-3xl font-bold">Список пользователей</h1>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <li key={user.id}>
            <Link
              href={`/users/${user.id}`}
              className="flex flex-col items-center border-2 border-fuchsia-900 p-6 rounded-3xl shadow-lg hover:opacity-70 hover:shadow-2xl transition-shadow duration-300"
            >
              <Image
                src={`https://compania.com.ua/img/usver.png`}
                alt={user.name}
                width={100}
                height={100}
              />
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
