"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function ButtonBack() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="bg-[#F4B7EA] rounded-full p-2 hover:opacity-60 transition-opacity duration-300 cursor-pointer"
    >
      <ArrowLeft size={45} color="black" />
    </button>
  );
}
