
import React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DatabaseIcon } from "lucide-react"

type CardEmptyDataProps = React.HTMLAttributes<HTMLDivElement>

const CardEmptyData: React.FC<React.PropsWithChildren<CardEmptyDataProps>> = ({ className, ...rest }) => {
  return (
    <Card className={cn([
      "grid place-items-center w-full",
      className
    ])}
      {...rest}
    >



      <CardContent className="text-center text-muted-foreground">

        <CardHeader className="flex flex-col items-center gap-4 py-8 text-card-foreground">
          <DatabaseIcon className="h-12 w-12 text-muted-foreground" />
          <CardTitle className="text-2xl font-bold">No hay datos disponibles</CardTitle>
        </CardHeader>

        <p>
          Parece que no hay datos para mostrar en este momento. Por favor, vuelve a intentarlo más tarde o intenta con una búsqueda diferente.
        </p>
      </CardContent>

    </Card>
  )
}
export default CardEmptyData