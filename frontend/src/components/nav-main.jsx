import { Link, useLocation } from "react-router-dom"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { ChevronRightIcon } from "lucide-react"

const isRoutable = (url) => url && url !== "#"

const normalizePath = (path) => {
    if(!path) return "/"
    return path.length > 1 ? path.replace(/\/$/, "") : path
    }

export function NavMain({items}) {
    const {pathname} = useLocation()
    const currentPath = normalizePath(pathname)

    const isActiveUrl = (url) => {
        if(!isRoutable(url)) return false
        return currentPath === normalizePath(url)
    }

    return (
    <SidebarGroup>
        <SidebarGroupLabel>Plataforma</SidebarGroupLabel>
        <SidebarMenu>
            {items.map((item) => {
                const itemActive = isActiveUrl(item.url)
                const hasActiveSubItem =
                    item.items?.some((subItem) => isActiveUrl(subItem.url)) ?? false

                return (
                    <Collapsible
                        key={`${item.title}-${currentPath}`}
                        asChild
                        defaultOpen={item.isActive || itemActive || hasActiveSubItem}
                    >
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild tooltip={item.title} isActive={itemActive}>
                                {isRoutable(item.url) ? (
                                    <Link to={item.url}>
                                        {item.icon}
                                        <span>{item.title}</span>
                                    </Link>
                                ) : (
                                    <span>
                                        {item.icon}
                                        <span>{item.title}</span>
                                    </span>
                                )}
                            </SidebarMenuButton>
                            {item.items?.length ? (
                                <>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuAction className="data-[state=open]:rotate-90">
                                            <ChevronRightIcon/>
                                            <span className="sr-only">Toggle</span>
                                        </SidebarMenuAction>
                                    </CollapsibleTrigger>

                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            {item.items.map((subItem) => {
                                                const subActive = isActiveUrl(subItem.url)
                                                return (
                                                    <SidebarMenuSubItem key={subItem.title}>
                                                        <SidebarMenuSubButton asChild isActive={subActive}>
                                                            {isRoutable(subItem.url) ? (
                                                                <Link to={subItem.url}>
                                                                    <span>{subItem.title}</span>
                                                                </Link>
                                                            ) : (
                                                                <span>{subItem.title}</span>
                                                            )}
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                )
                                            })}
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </>
                            ) : null}
                        </SidebarMenuItem>
                    </Collapsible>
                )
            })}
        </SidebarMenu>
    </SidebarGroup>
  );
}
