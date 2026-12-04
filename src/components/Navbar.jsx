import { AppBar, Box, Button,Badge, IconButton, Toolbar, Tooltip, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/ThemeStore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useLanguageStore } from '../store/LanguageStore';
import { useTranslation } from 'react-i18next';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
const toggleMode = useThemeStore((state)=>state.toggleMode);
const mode =useThemeStore((state)=>state.mode);
  const Logout = () => {
    logout();
  };
 const language = useLanguageStore((state) => state.language);
const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
 const { t } = useTranslation();
  return (
    <AppBar position="static" elevation={0}sx={{backgroundColor:"#FFFFFF",color:"#263957",borderBottom:"1px solid #EEEEF2",}}>
      <Toolbar sx={{minHeight :"75px",px:{xs:2,md:5},display:"flex",justifyContent:"space-between",gap:2}}>

      <Box component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            color: "inherit",
            flexShrink: 0,
          }}
        >
          <ShoppingBagOutlinedIcon
            sx={{
              color: "#C13C98",
              fontSize: 28,
            }}/>
             <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            fontWeight:700, letterSpacing:"-0.5px",
            textDecoration: "none",
            color: "inherit"
          }}
        >
          Kashop
        </Typography>
       <Tooltip title={mode=="light"?"Dark mode":"Light mode"}>
  <IconButton  color= "inherit" onClick={toggleMode}>
          {mode=="light"?<DarkModeIcon/>:<LightModeIcon/>}
     </IconButton>     
</Tooltip>
<Button  onClick={toggleLanguage} sx={{
              color: "#263957",
              minWidth: "auto",
              textTransform: "none",
              fontWeight: 600,
            }} >
  {language == "en"?"العربية":"English"}
</Button>
      </Box>
        <Box sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: { xs: 0.5, md: 2 },
            flexGrow: 1,
          }}
          >
          <Button color="inherit" component={Link} to="/">
           {t("nav.home")}
          </Button>
          <Button color="inherit"   component={Link} to="/products">
           {t("nav.productsPage")}
          </Button>

           
          
          <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexShrink: 0,
          }} >
            <Tooltip title={t("nav.carts")}>
            <IconButton
              component={Link}
              to="/cart"
              sx={{ color: "#263957" }}
            >
              <Badge
                color="primary"
                variant="dot"
              >
                < ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Tooltip>

 <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexShrink: 0,
          }}
        >
          {token ? (
            <Button color="inherit" onClick={Logout}>
              {t("nav.logout")}
            </Button>
          ) : (
            <>
              <Button
                color="inherit"
                component={Link}
                to="/login"
              >
                {t("nav.login")}
              </Button>

              <Button
                color="inherit"
                component={Link}
                to="/register"
                variant="contained"
                sx={{
                  backgroundColor: "#C13C98",
                  color: "#FFFFFF",
                  borderRadius: "6px",
                  px: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "none",

                  "&:hover": {
                    backgroundColor: "#92266F",
                    boxShadow: "none",
                  },
                }}
              >
                {t("nav.register")}
              </Button>
            </>
          )}

          <Tooltip title={t("nav.profile")}>
            <IconButton
              component={Link}
              to="/profile"
              sx={{ color: "#263957" }}
            >
              <PersonIcon />
            </IconButton>
          </Tooltip>
        </Box> 
          </Box>
          
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;