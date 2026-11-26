
import { Box, Container, Stack, Typography } from "@mui/material";
import KitchenCard from "../components/KitchenCard";

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Stack spacing={6} sx={{ py: 8 }}>
        <Box component="section">
          <Typography variant="h3" component="h1" gutterBottom>
            Willkommen bei Kitchen Shop
          </Typography>

          <Typography variant="body1">
            Entdecken Sie moderne Küchen für Ihr Zuhause.
          </Typography>
        </Box>

        <Box component="section">
          <Typography variant="h5" component="h2" gutterBottom>
            Unsere Küchen
          </Typography>

          <Box sx={{ mt: 3 }}>
            <KitchenCard />
          </Box>
        </Box>
      </Stack>
    </Container>
  );
}
