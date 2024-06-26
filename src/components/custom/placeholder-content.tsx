import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function PlaceholderContent() {
  return (
    <Card className="rounded-lg border-none mt-6">
      <CardContent className="p-6">
        <div className="flex justify-center items-center h-full">
          <div className="flex flex-col relative">
            <img
              src="/SANDBOX/secac/img/logo-light.png"
              alt="Placeholder Logo"
              className="size-60"
            />
            <div className="">
              <Link
                to="https://www.freepik.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground"
              >
                Designed by Freepik
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
