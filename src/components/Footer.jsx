import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Footer({ year }) {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#b5838d" }}>
      <Toolbar sx={{ justifyContent: "center" }}>
        <p>&copy; {year} CodeCraft Labs. All rights reserved.</p>
      </Toolbar>
    </AppBar>
  );
}
