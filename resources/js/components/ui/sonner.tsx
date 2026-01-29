import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-emerald-500" />,
        info: <InfoIcon className="size-4 text-blue-500" />,
        warning: <TriangleAlertIcon className="size-4 text-amber-500" />,
        error: <OctagonXIcon className="size-4 text-red-500" />,
        loading: <Loader2Icon className="size-4 animate-spin text-muted-foreground" />,
      }}
      style={
        {
          /* base */
          "--border-radius": "var(--radius)",

          /* normal */
          "--normal-bg": "hsl(var(--popover))",
          "--normal-text": "hsl(var(--popover-foreground))",
          "--normal-border": "hsl(var(--border))",

          /* success */
          "--success-bg": "hsl(143 85% 96%)",
          "--success-text": "hsl(145 80% 25%)",
          "--success-border": "hsl(145 80% 40%)",

          /* error */
          "--error-bg": "hsl(0 85% 96%)",
          "--error-text": "hsl(0 70% 30%)",
          "--error-border": "hsl(0 70% 45%)",

          /* warning */
          "--warning-bg": "hsl(48 100% 96%)",
          "--warning-text": "hsl(38 90% 30%)",
          "--warning-border": "hsl(38 90% 45%)",

          /* info */
          "--info-bg": "hsl(210 100% 96%)",
          "--info-text": "hsl(210 80% 30%)",
          "--info-border": "hsl(210 80% 45%)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }

