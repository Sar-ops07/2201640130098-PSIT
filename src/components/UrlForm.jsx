import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { saveUrl, getAllUrls } from "../utils/storage";

export default function UrlForm({ onUpdate }) {
  const [inputs, setInputs] = useState([{ original: "", validity: "", shortcode: "" }]);

  const handleChange = (i, field, value) => {
    const arr = [...inputs];
    arr[i][field] = value;
    setInputs(arr);
  };

  const addField = () => {
    if (inputs.length < 5) {
      setInputs([...inputs, { original: "", validity: "", shortcode: "" }]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    inputs.forEach((input) => {
      if (input.original) {
        saveUrl(input.original, input.validity, input.shortcode);
      }
    });
    setInputs([{ original: "", validity: "", shortcode: "" }]);
    onUpdate(getAllUrls());
  };

  return (
    <form onSubmit={handleSubmit}>
      {inputs.map((inp, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            label="Original URL"
            value={inp.original}
            onChange={(e) => handleChange(i, "original", e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Validity (minutes)"
            type="number"
            value={inp.validity}
            onChange={(e) => handleChange(i, "validity", e.target.value)}
            sx={{ width: 150 }}
          />
          <TextField
            label="Custom Shortcode"
            value={inp.shortcode}
            onChange={(e) => handleChange(i, "shortcode", e.target.value)}
            sx={{ width: 200 }}
          />
        </Box>
      ))}
      <Button onClick={addField} disabled={inputs.length >= 5}>
        Add More
      </Button>
      <Button type="submit" variant="contained" sx={{ ml: 2 }}>
        Shorten
      </Button>
    </form>
  );
}
