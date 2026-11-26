
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";

export default function KitchenCard() {
  return (
    <Card sx={{ maxWidth: 360 }}>
      <CardMedia
        component="img"
        height="220"
        image="/kitchen-placeholder.jpg"
        alt="Moderne Küche"
      />

      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom>
          Moderne Küche
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Elegantes Design für Ihr Zuhause.
        </Typography>

        <Typography variant="subtitle1" sx={{ mt: 2 }}>
          Preis auf Anfrage
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" variant="contained">
          Anfragen
        </Button>
      </CardActions>
    </Card>
  );
}
