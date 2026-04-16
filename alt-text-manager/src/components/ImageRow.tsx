import { Box, Checkbox, Typography } from "@mui/material";
import AltTextEditor from "./AltTextEditor";
import { ImageItem } from "../`/images/imageTypes";

interface Props {
  image: ImageItem;
}

export default function ImageRow({ image }: Props) {
  return (
    <Box display="grid" gridTemplateColumns="50px 200px 250px 1fr 1fr" gap={2} p={2}>
      
      <Checkbox />

      <img
        src={image.thumbnailUrl}
        style={{ width: 120, borderRadius: 8 }}
        alt=""
      />

      <Box>
        <Typography>
          Complexity: {image.metrics.complexity}
        </Typography>

        <Typography>
          Confidence: {image.metrics.confidence}%
        </Typography>

        <Typography>
          Type: {image.metrics.imageType}
        </Typography>
      </Box>

      <AltTextEditor value={image.altText.short.text} />

      <AltTextEditor value={image.altText.long.text} />

    </Box>
  );
}