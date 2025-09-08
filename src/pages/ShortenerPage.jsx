import React from "react";
import { Container, Typography } from "@mui/material";
import UrlForm from "../components/UrlForm";
import UrlTable from "../components/UrlTable";
import { getAllUrls } from "../utils/storage";

export default function ShortenerPage() {
  const [urls, setUrls] = React.useState(getAllUrls());

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Shorten URLs
      </Typography>
      <UrlForm onUpdate={setUrls} />
      <UrlTable urls={urls} />
    </Container>
  );
}
