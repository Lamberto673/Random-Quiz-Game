import { SignIn } from "@stackframe/stack";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center ">
      <div className="max-w-md space-y-8 border-2 border-black p-5 rounded-lg w-100  bg-black shadow-2xl">
        <SignIn />
      </div>
      <Link className="text-center" href={"/Home"}>
        Continue
      </Link>
    </div>
  );
};

export default page;
