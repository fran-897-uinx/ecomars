"use client";
import {
  AppWindowIcon,
  CodeIcon,
  EyeIcon,
  LucideEyeOff,
  PenBoxIcon,
  Unlock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThirdParty } from "../Thirdparty";
import Link from "next/link";
import { useState } from "react";
import { Field, FieldTitle } from "@/components/ui/field";

// type Auth = {
//   type: string;
// };

// function AuthModal({ type }: { type: string }) {
//   //   const [showPassword, setShowPassword] = useState(false);
//   //   const [formData, setFormData] = useState({
//   //     fullname: "",
//   //     password: "",
//   //     email: "",
//   //   });
//   //   const RegDialog = ({ type }: Auth) => {
//   //     // const submit = (error) => {
//   //     //     error.preventDefault();
//   //     //     console.log(`${ type }`, formData)
//   //     // }
//   //   };
//   return <></>;
// }
export default function Account() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="lg:flex lg:justify-between md:px-20 py-15 grid px-5 w-full md:grid md:place-content-center mt-10">
      <aside className="hidden md:grid border-2 md:w-md lg:w-lg rounded-2xl place-content-center from-20% from-blue-900  to-65% to-gray-900 bg-gradient-to-t md:py-10 md:mb-7">
          <h1 className="text-md bg-gradient-to-b from-gray-900 to-blue-900 bg-clip-text text-center font-bold font-mono text-amber-50">
            Welcome-To-Ecomares-Emipre
          </h1>
        <div className="border p-4 items-center place-content-center text-center bg-gray-700 rounded-2xl">
          <span className="bg-gradient-to-b from-gray-900 to-blue-900 text-xs rounded-full px-2 py-1 text-white font-mono">
            EMS
          </span>
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-gray-200 to-blue-500 bg-clip-text text-transparent flex items-center gap-2 text-center"
          >
            Ecomares-Empire
          </Link>
        </div>
      </aside>
      <div className="flex w-full  max-w-sm md:max-w-md  flex-col gap-6">
        <Tabs defaultValue="Login">
          <TabsList className="place-self-center">
            <TabsTrigger value="Login">Login</TabsTrigger>
            <TabsTrigger value="Register">Register</TabsTrigger>
          </TabsList>
          <TabsContent value="Login">
            <Card>
              <CardHeader>
                <CardTitle
                  className="text-2xl font-extrabold font-mono bg-gradient-to-b from-gray-900 to-green-500 bg-clip-text flex gap-2 items-center text-transparent
                 "
                >
                  Login{" "}
                  <Unlock
                    className="bg-gradient-to-b from-gray-900 to-green-500 bg-clip-text text-black"
                    size={20}
                  />
                </CardTitle>
                <CardDescription>Login to Your Account</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-name">FullName</Label>
                  <Input id="tabs-demo-name" placeholder="Pedro Duarte" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-username">Username</Label>
                  <Input
                    id="tabs-demo-username"
                    placeholder="example@gmail.com"
                    type="email"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-password">Password</Label>
                  <div className="flex items-center gap-1">
                    <Input
                      id="tabs-demo-password"
                      placeholder="**********"
                      type={showPassword ? "text" : "password"}
                    />
                    <Button
                      className=" transform text-gray-400 transition-colors duration-200 rounded-3xl"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <LucideEyeOff /> : <EyeIcon />}
                    </Button>
                  </div>
                </div>
                <Button>Login</Button>
              </CardContent>
              <CardFooter>
                <ThirdParty />
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="Register">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-extrabold font-mono bg-gradient-to-t from-gray-900 to-blue-400 bg-clip-text text-transparent flex items-center gap-3">
                  Register <PenBoxIcon size={20} className="text-black" />{" "}
                </CardTitle>
                <CardDescription>
                  Create A New Account With Ecomarse
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-current">FullName</Label>
                  <Input
                    id="tabs-demo-current"
                    placeholder="Mark Benson deon"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-email">Email</Label>
                  <Input
                    id="tabs-demo-email"
                    placeholder="example@gmail.com"
                    type="email"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-new">New password</Label>
                  <div className="flex items-center gap-1">
                    <Input
                      id="tabs-demo-password"
                      placeholder="**********"
                      type={showPassword ? "text" : "password"}
                    />
                    <Button
                      className=" transform text-gray-400 transition-colors duration-200 rounded-3xl"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <LucideEyeOff /> : <EyeIcon />}
                    </Button>
                  </div>
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-confirm">Confirm password</Label>
                  <div className="flex items-center gap-1">
                    <Input
                      id="tabs-demo-password"
                      placeholder="**********"
                      type={showPassword ? "text" : "password"}
                    />
                    <Button
                      className=" transform text-gray-400 transition-colors duration-200 rounded-3xl"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <LucideEyeOff /> : <EyeIcon />}
                    </Button>
                  </div>
                </div>
                <Button>Register To Ecomares</Button>
              </CardContent>
              <CardFooter>
                <ThirdParty />
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
