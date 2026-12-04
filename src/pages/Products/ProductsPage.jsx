import { useState } from "react";
import { useTranslation } from "react-i18next";

import { UseProducts } from "../../hooks/UseProducts";
import ProductCard from "../../components/Products/ProductCard";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  MenuItem,
  Pagination,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { UseCategories } from "../../hooks/UseCategories";
import CategoryItem from "../../components/Categories/CategoriesItem";

import Search from "../../components/Search/Search";

import useSearch from "../../hooks/useSearch";

function ProductsPage() {
  const { t } = useTranslation(); 
  

  // Page State
  const [page, setPage] = useState(1);
 const [search, setSearch] = useState("");

const {data:products, isLoading: searchLoading,} = useSearch(search);
  const { data: categories = [] } = UseCategories ();
const [selectedCategory, setSelectedCategory] = useState("");
  // Sort State
  const [sortOption, setSortOption] = useState("price-desc");
  const [minPrice, setMinPrice] = useState("");
const [maxPrice, setMaxPrice] = useState("");
const [appliedMinPrice, setAppliedMinPrice] = useState("");
const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
  // Sort Options
  const sortOptions = {
    "name-asc": {
      sortBy: "name",
      ascending: true,
    },
    "name-desc": {
      sortBy: "name",
      ascending: false,
    },
    "rating-desc": {
      sortBy: "rating",
      ascending: false,
    },
    "rating-asc": {
      sortBy: "rating",
      ascending: true,
    },
    "price-asc": {
      sortBy: "price",
      ascending: true,
    },
    "price-desc": {
      sortBy: "price",
      ascending: false,
    },
  };

  // Fetch Products
 const { data, isPending, isError } = UseProducts({
    page,
    limit: 3,
    ...sortOptions[sortOption],
    categoryId:
    selectedCategory === ""
      ? undefined
      : Number(selectedCategory),
 minPrice:
    appliedMinPrice === ""
      ? undefined
      : Number(appliedMinPrice),
  maxPrice:
    appliedMaxPrice === ""
      ? undefined
      : Number(appliedMaxPrice),
});
 const totalPages = Math.ceil(
  (data?.totalCount || 0) / (data?.limit || 3)
);

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
    setPage(1);
  };

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("home.loadProductsError")}
      </Alert>
    );
  }

  return (
   
  <Container maxWidth="xl" sx={{ py: 4 }}>

    <Typography variant="h4" sx={{ mb: 4 }}>
      {t("home.products")}
    </Typography>
<Search onSearch={setSearch} />
    {/* Main Page Grid */}
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "260px minmax(0, 1fr)",
        },
        gap: 4,
        alignItems: "start",
      }}
    >

      {/* Left Column - Empty for Future Use */}
      <Box>
        {/* LEFT COLUMN - FILTER */}
        
<Box
  sx={{
    p: 3,
    border: "1px solid",
    borderColor: "divider",
    borderRadius: 3,
  }}
>
  <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
   {t("products.filterByPrice")}
  </Typography>

  <TextField
    fullWidth
    label={t("products.minPrice")}
    type="number"
    size="small"
    value={minPrice}
    onChange={(e) => setMinPrice(e.target.value)}
    sx={{ mb: 2 }}
  />

  <TextField
    fullWidth
    label={t("products.maxPrice")}
    type="number"
    size="small"
    value={maxPrice}
    onChange={(e) => setMaxPrice(e.target.value)}
  />

  <Button
    fullWidth
    variant="contained"
    sx={{ mt: 2 }}
    onClick={() => {
      setAppliedMinPrice(minPrice);
      setAppliedMaxPrice(maxPrice);
      setPage(1);
    }}
  >
   {t("products.applyFilter")}
  </Button>
</Box>
<Box sx={{ mt: 3 }}>
  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
    Category ID
  </Typography>

  <CategoryItem
    categories={categories}
    value={selectedCategory}
    onChange={(e) => {
      setSelectedCategory(e.target.value);
      setPage(1);
    }}
    width="100%"
  />
</Box>
      </Box>

      {/* Right Column - Products */}
      <Box>

        {/* Sort By */}
        <Box sx={{ mb: 3, maxWidth: 250, ml: "auto" }}>
          <Typography sx={{ mb: 1 }}>
         {t("products.sortBy")}
          </Typography>

          <Select
            fullWidth
            value={sortOption}
            onChange={handleSortChange}
            size="small"
          >
            <MenuItem value="name-asc">
           {t("products.nameAToZ")}
            </MenuItem>

            <MenuItem value="name-desc">
         {t("products.nameZToA")}
            </MenuItem>

            <MenuItem value="rating-desc">
             {t("products.ratingHighToLow")}
            </MenuItem>

            <MenuItem value="rating-asc">
           {t("products.ratingLowToHigh")}
            </MenuItem>

            <MenuItem value="price-asc">
           {t("products.priceLowToHigh")}
            </MenuItem>

            <MenuItem value="price-desc">
           {t("products.priceHighToLow")}
            </MenuItem>
          </Select>
        </Box>

        {/* Products Grid */}
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "repeat(1, minmax(0, 1fr))",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(3, minmax(0, 1fr))",
            },
          }}
        >
          {data?.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </Box>

        {/* Pagination */}
        <Pagination
          count={totalPages}
          page={page}
          onChange={(event, value) => {
            setPage(value);
          }}
          sx={{
            mt: 4,
            display: "flex",
            justifyContent: "center",
          }}
        />

      </Box>
    </Box>
  </Container>
);

}

export default ProductsPage;