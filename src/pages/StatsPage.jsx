import React from "react";
import { Container, Typography, Table, TableHead, TableRow, TableCell, TableBody, Paper } from "@mui/material";
import { getAllUrls } from "../utils/storage";

export default function StatsPage() {
  const [urls, setUrls] = React.useState(getAllUrls());

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Expiry</TableCell>
              <TableCell>Clicks</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((u) => (
              <TableRow key={u.shortcode}>
                <TableCell>
                  <a href={`/${u.shortcode}`} target="_blank" rel="noreferrer">
                    {window.location.origin}/{u.shortcode}
                  </a>
                </TableCell>
                <TableCell>{u.original}</TableCell>
                <TableCell>{new Date(u.expiry).toLocaleString()}</TableCell>
                <TableCell>{u.clicks?.length || 0}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
