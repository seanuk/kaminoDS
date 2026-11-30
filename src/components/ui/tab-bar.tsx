import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

function TabBar({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="tab-bar"
      className={cn(
        "flex w-full border-t-(length:--number-border-width-sm) border-(--tab-bar-border) bg-(--tab-bar-surface) px-(--number-spacing-xs) pt-(--tab-bar-padding-t-b) pb-[max(var(--tab-bar-padding-t-b),env(safe-area-inset-bottom))]",
        className
      )}
      {...props}
    />
  )
}

type TabBarItemProps = useRender.ComponentProps<"a"> & {
  /** Marks the item for the current page. Sets aria-current. */
  active?: boolean
  /** A Lucide icon element. It is hidden from screen readers, as the label names the item. */
  icon: React.ReactElement
}

function TabBarItem({
  className,
  render,
  active = false,
  icon,
  children,
  ...props
}: TabBarItemProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn(
          "flex min-h-(--tab-bar-item-min-height) min-w-(--grid-0) flex-1 flex-col items-center justify-center gap-(--number-spacing-xxs) rounded-(--number-radius-xs) text-label-sm text-(--tab-bar-content) no-underline transition-colors outline-none hover:text-(--tab-bar-content-hover) focus-visible:shadow-(--shadow-focus-primary) aria-[current=page]:font-(weight:--text-heading-sm--font-weight) aria-[current=page]:text-(--tab-bar-content-active) [&_svg]:size-(--grid-24) [&_svg]:shrink-0",
          className
        ),
        children: (
          <>
            {React.cloneElement(icon, { "aria-hidden": true } as React.SVGProps<SVGSVGElement>)}
            <span>{children}</span>
          </>
        ),
      },
      props
    ),
    render,
    state: { slot: "tab-bar-item", active },
  })
}

export { TabBar, TabBarItem }
