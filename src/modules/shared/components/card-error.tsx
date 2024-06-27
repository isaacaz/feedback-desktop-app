import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { RefreshCcw, TriangleAlert, TriangleAlertIcon } from "lucide-react";

type CardErrorProps = React.HTMLAttributes<HTMLDivElement> & {
  onRetry?: () => void;
}

const CardError: React.FC<CardErrorProps> = (props) => {
  const { className, onRetry, ...rest } = props
  return (
    <Card className={cn([
      "w-full grid place-items-center",
      className
    ])}
      {...rest}
    >
      <CardContent className="flex flex-col items-center gap-4 p-8">
        <TriangleAlertIcon className="h-12 w-12 text-destructive" />
        <div className="space-y-1 text-center">
          <CardTitle className="text-xl font-bold">Ups. Algo salio mal.</CardTitle>
          <CardDescription className="text-muted-foreground">
            Hubo un error procesando la solicitud. Por favor, intenta de nuevo.
          </CardDescription>
        </div>
        <Button variant="outline" onClick={onRetry}>
          Reintentar <RefreshCcw className="size-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
};
export default CardError;
