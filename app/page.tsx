"use server";
import Image from "next/image";
import ListofQuestions from "./components/ListofQuestions";
import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen  ">
      <h1 className="mb-7 text-2xl">Welcome to the Random Quiz Challenge</h1>
      <Link
        href={`/Sign-In`}
        className="border border-black rounded-lg p-2.5 bg-amber-400 text-2xl hover:-translate-y-1 transition duration-150 ease-in  "
      >
        Sign In
      </Link>
    </div>
  );
}
