import { useState } from "react";
import {
  Box,
  TextField,
  Button,
} from "@mui/material";

import { useTranslation } from "react-i18next";

function Search({ onSearch }) {
  const { t } = useTranslation();

  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();
  onSearch(searchTerm.trim());
};

  return (
   <Box
  component="form"
  onSubmit={handleSubmit}
  sx={{
    display: "flex",
    alignItems: "center",
    gap: 1,
    mb: 2,
    maxWidth: 350,
  }}
>
  <TextField
    size="small"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    placeholder={t("products.searchPlaceholder")}
    sx={{
      width: 230,
      "& .MuiInputBase-root": {
        height: 35,
        fontSize: 13,
      },
    }}
  />

  <Button
    type="submit"
    variant="contained"
    size="small"
    sx={{
      height: 35,
      minWidth: 55,
      fontSize: 12,
      px: 1,
      whiteSpace: "nowrap",
    }}
  >
    {t("products.search")}
  </Button>
</Box>
  );
}

export default Search;