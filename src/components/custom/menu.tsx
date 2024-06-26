"use client"

import { useCallback, useEffect, useState } from "react"
import logo from "@/assets/logo.png"
import { Globe, Mic, Sailboat } from "lucide-react"
import { WindowTitlebar } from "tauri-controls"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

import { AboutDialog } from "./about-dialog"
import { MenuModeToggle } from "./menu-mode-toggle"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"

export function Menu() {
  const closeWindow = useCallback(async () => {
    /*  const {  } = await import("@tauri-apps/plugin-window")
 
     appWindow.close() */
  }, [])

  return (
    <WindowTitlebar
    // controlsOrder="platform"
    // windowControlsProps={{ platform: "macos", className: "" }}

    >
      <Menubar className="rounded-none border-b border-none pl-2 lg:pl-3">
        <MenubarMenu>
          <div className="inline-flex h-fit w-fit items-center text-cyan-500">
            <Sailboat className="h-5 w-5" />
          </div>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="font-bold">FEEDBACK</MenubarTrigger>
          <Dialog>
            <MenubarContent>
              <DialogTrigger asChild>
                <MenubarItem>Sobre la Aplicacion</MenubarItem>
              </DialogTrigger>

              <MenubarSeparator />
              <MenubarItem>
                Ajustes<MenubarShortcut>⌘,</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />

              <MenubarShortcut />
              <MenubarItem onClick={closeWindow}>
                Salir <MenubarShortcut>⌘Q</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
            <AboutDialog />
          </Dialog>
        </MenubarMenu>


        <MenubarMenu>
          <MenubarTrigger>Cuenta</MenubarTrigger>
          <MenubarContent forceMount>
            <MenubarLabel inset>Cambiar Departamento</MenubarLabel>
            <MenubarSeparator />
            <MenubarRadioGroup value="benoit">
              <MenubarRadioItem value="andy">Sistemas</MenubarRadioItem>
              <MenubarRadioItem value="benoit">Caja</MenubarRadioItem>
              <MenubarRadioItem value="Luis">Registro</MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarSeparator />

          </MenubarContent>
        </MenubarMenu>

        <MenuModeToggle />
      </Menubar>
    </WindowTitlebar>
  )
}
