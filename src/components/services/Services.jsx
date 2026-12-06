import React from "react";
import { Box, Typography } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

import "./services.css";

const Services = () => {
  return (
    <Box className="services-section">
      <Box className="services-container" sx={{
        bgcolor: "background.default",
        color: "text.primary",
      }} >

        <Services.Item
          icon={<LocalShippingOutlinedIcon />}
          title="Free Insured Delivery"
          description="Complimentary express shipping with"
          secondDescription="real-time transit insurance."
        />

        <Services.Item
          icon={<VerifiedUserOutlinedIcon />}
          title="2-Year Warranty on Tech"
          description="Full hardware coverage and priority"
          secondDescription="service with expert support."
        />

        <Services.Item
          icon={<AutorenewOutlinedIcon />}
          title="30-Day Easy Returns"
          description="No questions asked policy with"
          secondDescription="prepaid door-to-door labels."
        />

        <Services.Item
          icon={<SupportAgentOutlinedIcon />}
          title="24/7 Expert Support"
          description="Direct chat access to tech specialists"
          secondDescription="and lifestyle stylists."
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