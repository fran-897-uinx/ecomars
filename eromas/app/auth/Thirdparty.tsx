import { Button } from "@/components/ui/button";

export function ThirdParty() {
  return (
    <main className="space-y-2">
      <Button variant={"outline"} className="w-full p-2">
        Countine with Google
      </Button>
      <Button variant={"outline"} className="w-full">
        Countine with Github
      </Button>
      <Button variant={"outline"} className="w-full">
        Countine with Apple
      </Button>
    </main>
  );
}
