import { Theme as MUITheme } from "@mui/material";

declare module "@emotion/react" {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface, @typescript-eslint/no-empty-object-type
  export interface Theme extends MUITheme {}
}
