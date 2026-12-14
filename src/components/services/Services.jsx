import React from "react";
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

import "./services.css";

const Services = () => {
  const { t } = useTranslation();

  return (
    <Box className="services-section">
      <Box
        className="services-container"
        sx={{
          bgcolor: "background.default",
          color: "text.primary",
        }}
      >
        <Services.Item
          icon={<LocalShippingOutlinedIcon />}
          title={t("services.deliveryTitle")}
          description={t("services.deliveryDescription")}
          secondDescription={t("services.deliverySecondDescription")}
        />

        <Services.Item
          icon={<VerifiedUserOutlinedIcon />}
          title={t("services.warrantyTitle")}
          description={t("services.warrantyDescription")}
          secondDescription={t("services.warrantySecondDescription")}
        />

        <Services.Item
          icon={<AutorenewOutlinedIcon />}
          title={t("services.returnsTitle")}
          description={t("services.returnsDescription")}
          secondDescription={t("services.returnsSecondDescription")}
        />

        <Services.Item
          icon={<SupportAgentOutlinedIcon />}
          title={t("services.supportTitle")}
          description={t("services.supportDescription")}
          secondDescription={t("services.supportSecondDescription")}
        />
      </Box>
    </Box>
  );
};

Services.Item = ({ icon, title, description, secondDescription }) => {
  return (
    <Box className="service-card">
      <Box className="service-icon">
        {icon}
      </Box>

      <Box className="service-content">
        <Typography className="service-title">
          {title}
        </Typography>

        <Typography className="service-description">
          {description}
        </Typography>

        <Typography className="service-description">
          {secondDescription}
        </Typography>
      </Box>
    </Box>
  );
};

export default Services;