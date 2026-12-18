import { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Container,
  FormControlLabel,
  MenuItem,
  Pagination,
  Select,
  Slider,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { UseProducts } from "../../hooks/UseProducts";
import { UseCategories } from "../../hooks/UseCategories";
import useSearch from "../../hooks/useSearch";

import ProductCard from "../../components/Products/ProductCard";
import Search from "../../components/Search/Search";

import "./products.css";

function ProductsPage() {
  const { t } = useTranslation();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  // Search API
  const {
    data: products,
    isLoading: searchLoading,
    isError: searchError,
  } = useSearch(search);

  // Categories API
  const { data: categories = [] } = UseCategories();

  // API Filters
  const [selectedCategory, setSelectedCategory] = useState("");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [appliedMinPrice, setAppliedMinPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");

  // Design Only Filters
  const [selectedRating, setSelectedRating] = useState("");
  const [inStockOnly, setInStockOnly] = useState(true);
  const [shoporaFlagship, setShoporaFlagship] = useState(false);
  const [categoryExpanded, setCategoryExpanded] = useState(true);

  // Sort
  const [sortOption, setSortOption] = useState("price-desc");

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

  // Products API - unchanged
  const {
    data,
    isPending,
    isError,
  } = UseProducts({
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

  const displayedProducts =
    search.trim().length > 0
      ? products || []
      : data || [];

  // Sort
  const handleSortChange = (event) => {
    setSortOption(event.target.value);
    setPage(1);
  };

  // Apply API Price Filter
  const handleApplyFilter = () => {
    setAppliedMinPrice(minPrice);
    setAppliedMaxPrice(maxPrice);
    setPage(1);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setMinPrice("");
    setMaxPrice("");

    setAppliedMinPrice("");
    setAppliedMaxPrice("");

    setSelectedCategory("");

    // Design only
    setSelectedRating("");
    setInStockOnly(false);
    setShoporaFlagship(false);

    setPage(1);
  };

  // Loading
  if (isPending && !search.trim()) {
    return (
      <Box className="products-loading">
        <CircularProgress />
      </Box>
    );
  }

  // Error
  if (isError && !search.trim()) {
    return (
      <Alert severity="error">
        {t("home.loadProductsError")}
      </Alert>
    );
  }

  return (
    <Container
      maxWidth={false}
      className="products-container"
    >

      {/* ================= HEADER ================= */}

      <Box className="products-header">

        <Box className="products-breadcrumb">

          <Typography className="breadcrumb-home">
            {t("home.home")}
          </Typography>

          <Typography className="breadcrumb-separator">
            /
          </Typography>

          <Typography className="breadcrumb-current">
            {t("home.products")}
          </Typography>

        </Box>

        <Box className="products-header-content">

          <Typography className="products-page-title">
            Curated Collection
          </Typography>

          <Typography className="products-count">
            {search.trim()
              ? displayedProducts.length
              : data?.totalCount || 74}{" "}
            items
          </Typography>

          <Box className="products-search">
            <Search
              onSearch={(value) => {
                setSearch(value);
                setPage(1);
              }}
            />
          </Box>

          <Box className="products-sort">

            <Select
              fullWidth
              value={sortOption}
              onChange={handleSortChange}
              size="small"
              className="products-sort-select"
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

        </Box>

      </Box>

      {/* ================= PRODUCTS LAYOUT ================= */}

      <Box className="products-layout">

        {/* ================= FILTER SIDEBAR ================= */}

        <Box className="products-sidebar">

          {/* Filter Heading */}

          <Box className="filters-heading">

            <Typography className="filters-title">
              <span className="filter-icon">☷</span>
              Filters
            </Typography>

            <Button
              className="reset-filters"
              onClick={handleResetFilters}
            >
              Reset All
            </Button>

          </Box>

          {/* Active Tags */}

          <Box className="active-tags-section">

            <Typography className="active-tags-label">
              ACTIVE TAG
            </Typography>

            <Box className="active-tags">

              {selectedCategory && (
                <Box className="active-tag">

                  <span>
                    {categories.find(
                      (cat) =>
                        String(cat.id) === selectedCategory
                    )?.name}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("");
                      setPage(1);
                    }}
                  >
                    ×
                  </button>

                </Box>
              )}

              {(appliedMinPrice !== "" ||
                appliedMaxPrice !== "") && (

                <Box className="active-tag price-tag">

                  <span>
                    ${appliedMinPrice || "0"} - $
                    {appliedMaxPrice || "Max"}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setMinPrice("");
                      setMaxPrice("");
                      setAppliedMinPrice("");
                      setAppliedMaxPrice("");
                      setPage(1);
                    }}
                  >
                    ×
                  </button>

                </Box>

              )}

            </Box>

          </Box>

          {/* Category Filter */}

          <Box className="filter-section category-filter">

            <Box
              className="filter-section-heading"
              onClick={() =>
                setCategoryExpanded(!categoryExpanded)
              }
            >

              <Typography className="filter-section-title">
                Category
              </Typography>

              <Typography className="filter-arrow">
                {categoryExpanded ? "⌃" : "⌄"}
              </Typography>

            </Box>

            {categoryExpanded && (

              <Box className="category-options">

                {categories.map((category) => (

                  <FormControlLabel
                    key={category.id}
                    className="category-option"

                    control={
                      <Checkbox
                        checked={
                          selectedCategory ===
                          String(category.id)
                        }

                        onChange={(e) => {
                          setSelectedCategory(
                            e.target.checked
                              ? String(category.id)
                              : ""
                          );

                          setPage(1);
                        }}
                      />
                    }

                    label={category.name}
                  />

                ))}

              </Box>

            )}

          </Box>

          {/* Price Range */}

          <Box className="filter-section price-filter">

            <Typography className="filter-section-title">
              Price Range
            </Typography>

            <Slider
              value={[
                minPrice === ""
                  ? 50
                  : Number(minPrice),

                maxPrice === ""
                  ? 1500
                  : Number(maxPrice),
              ]}

              min={50}
              max={1500}
              step={50}
              disableSwap

              onChange={(event, newValue) => {
                setMinPrice(String(newValue[0]));
                setMaxPrice(String(newValue[1]));
              }}

              className="price-range-slider"
            />

            <Box className="price-inputs">

              <TextField
                label="Min Price"
                type="number"
                size="small"
                value={minPrice}

                onChange={(e) =>
                  setMinPrice(e.target.value)
                }
              />

              <TextField
                label="Max Price"
                type="number"
                size="small"
                value={maxPrice}

                onChange={(e) =>
                  setMaxPrice(e.target.value)
                }
              />

            </Box>

            <Button
              fullWidth
              variant="contained"
              className="apply-filter-button"
              onClick={handleApplyFilter}
            >
              {t("products.applyFilter")}
            </Button>

          </Box>

          {/* Customer Ratings - Design Only */}

          <Box className="filter-section ratings-filter">

            <Typography className="filter-section-title">
              Customer Ratings
            </Typography>

            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedRating === "4"}

                  onChange={() =>
                    setSelectedRating(
                      selectedRating === "4" ? "" : "4"
                    )
                  }
                />
              }

              label={
                <span className="rating-option">

                  <span className="stars">
                    ★★★★☆
                  </span>

                  & Up (4.0+)

                </span>
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedRating === "3"}

                  onChange={() =>
                    setSelectedRating(
                      selectedRating === "3" ? "" : "3"
                    )
                  }
                />
              }

              label={
                <span className="rating-option">

                  <span className="stars">
                    ★★★☆☆
                  </span>

                  & Up (3.0+)

                </span>
              }
            />

          </Box>

          {/* Availability & Brand - Design Only */}

          <Box className="filter-section availability-filter">

            <Typography className="filter-section-title">
              Availability & Brand
            </Typography>

            <Box className="toggle-row">

              <Typography>
                In-Stock Only
              </Typography>

              <Switch
                checked={inStockOnly}

                onChange={(e) =>
                  setInStockOnly(e.target.checked)
                }
              />

            </Box>

            <Box className="toggle-row">

              <Typography>
                Shopora Flagship
              </Typography>

              <Switch
                checked={shoporaFlagship}

                onChange={(e) =>
                  setShoporaFlagship(e.target.checked)
                }
              />

            </Box>

          </Box>

          {/* Shopora Express */}

          <Box className="shopora-express">

            <Typography className="express-title">
              <span>▣</span>
              Shopora Express
            </Typography>

            <Typography className="express-description">
              Complimentary next-day white glove delivery
              for members on all audio and smartphone releases.
            </Typography>

          </Box>

        </Box>

        {/* ================= PRODUCTS CONTENT ================= */}

        <Box className="products-content">

          {search.trim() && searchLoading ? (

            <Box className="products-loading">
              <CircularProgress />
            </Box>

          ) : search.trim() && searchError ? (

            <Alert severity="error">
              {t("home.loadProductsError")}
            </Alert>

          ) : displayedProducts.length > 0 ? (

            <Box className="products-grid">

              {displayedProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))}

            </Box>

          ) : (

            <Box className="products-empty">
              {t("products.noProducts")}
            </Box>

          )}

          {/* Pagination */}

          {!search.trim() && (

            <Box className="products-pagination">

              <Pagination
                count={totalPages}
                page={page}

                onChange={(event, value) =>
                  setPage(value)
                }
              />

            </Box>

          )}

        </Box>

      </Box>

    </Container>
  );
}

export default ProductsPage;