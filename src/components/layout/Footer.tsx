import React from "react";
import {
  Typography,
  IconButton,
  Box,
  Container,
  Grid,
  Link,
} from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "#" },
        { label: "FAQs", href: "#" },
        { label: "Terms", href: "#" },
      ],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "background.paper",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        mt: "auto",
      }}
    >
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Brand */}
          <Grid item xs={12} md={5}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                mb: 0.5,
                background: "linear-gradient(135deg, #e50914, #ff6b6b)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              CineBook
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontSize: "0.85rem", maxWidth: 320, mb: 1 }}
            >
              Seamless movie bookings with the best seats, every time.
            </Typography>

            <Box sx={{ display: "flex", gap: 0.5 }}>
              {[TwitterIcon, FacebookIcon, InstagramIcon].map((Icon, i) => (
                <IconButton
                  key={i}
                  size="small"
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Links */}
          {footerLinks.map((section) => (
            <Grid item xs={6} sm={3} key={section.title}>
              <Typography
                variant="caption"
                sx={{ fontWeight: 600, mb: 1, display: "block" }}
              >
                {section.title}
              </Typography>

              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  p: 0,
                  m: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.5,
                }}
              >
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      underline="none"
                      sx={{
                        color: "text.secondary",
                        fontSize: "0.8rem",
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Bar */}
        <Box
          sx={{
            mt: 2,
            pt: 1.5,
            borderTop: "1px solid rgba(255,255,255,0.05)",
            textAlign: "center",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © {currentYear} CineBook
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
