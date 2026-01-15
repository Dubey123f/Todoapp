import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROUTES, ROLES } from "../utills/constant";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <AppBar position="static">
      <Toolbar className="flex justify-between">
        <Typography
          variant="h6"
          className="cursor-pointer"
          onClick={() => navigate(ROUTES.DASHBOARD)}
        >
          Todo App
        </Typography>

        <div className="flex gap-2">
          <Button color="inherit" onClick={() => navigate(ROUTES.PROFILE)}>
            Profile
          </Button>

          {user.role === ROLES.ADMIN && (
            <Button color="inherit" onClick={() => navigate(ROUTES.ADMIN)}>
              Admin
            </Button>
          )}

          <Button
            color="inherit"
            onClick={() => {
              logout();
              navigate(ROUTES.LOGIN);
            }}
          >
            Logout
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
