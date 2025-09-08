import React from "react";
import { Paper, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

export default function UrlTable({ urls }) {
  if (!urls.length) return null;
  return (
    <Paper sx={{ mt: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Expiry</TableCell>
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
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
