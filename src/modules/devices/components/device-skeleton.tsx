
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Power, PowerOff, Sigma, SmartphoneIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"


type DeviceDisplayProps = React.HTMLAttributes<HTMLDivElement>

export const DeviceSkeleton: React.FC<DeviceDisplayProps> = (props) => {
   const { className, ...rest } = props

   return (
      <Card className={cn([
         "relative",
         className
      ])} {...rest}>
         <CardHeader className="flex items-center gap-4">
            <div className="bg-gray-100 p-3 rounded-md dark:bg-gray-800">
               <SmartphoneIcon className="w-6 h-6" />
            </div>
            <div>
               <CardTitle>
                  <Skeleton className="w-40 h-8" />
               </CardTitle>
            </div>

            {/* STATUS ABSOLUTE RIGT */}
            <div className={cn([
               "absolute right-2 top-2",
               "p-2 rounded-full",
            ])}>
               <Skeleton className="size-10 rounded-full" />
            </div>
         </CardHeader>
         <CardContent className="grid gap-4  ">
            <div className="flex items-center justify-between">
               <div className="text-sm text-gray-500 dark:text-gray-400">Dispositivo</div>
               <div className="font-medium"> <Skeleton className="w-60 h-4" /></div>
            </div>
            <div className="flex items-center justify-between">
               <div className="text-sm text-gray-500 dark:text-gray-400">Sistema Operativo</div>
               <div className="font-medium"><Skeleton className="w-52 h-4" /></div>
            </div>

            <div className="flex items-center justify-between">
               <div className="text-sm text-gray-500 dark:text-gray-400">Ip</div>
               <div className="font-medium"><Skeleton className="w-56 h-4" /></div>
            </div>

            <div className="flex items-center justify-between">
               <div className="text-sm text-gray-500 dark:text-gray-400">Usuario</div>
               <div className="font-medium"><Skeleton className="w-52 h-4" /></div>
            </div>


         </CardContent>

         <CardFooter className="">
            <Skeleton className="w-full h-10" />
         </CardFooter>
      </Card>
   )
}

