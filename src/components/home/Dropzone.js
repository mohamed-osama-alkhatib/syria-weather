// Libs
import { useDropzone } from "react-dropzone";
//MUI
import { Box } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const Dropzone = ({ onDrop }) => {
  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <Box {...getRootProps()} className="drop-box">
      <input {...getInputProps()} />
      <CloudUploadIcon sx={{ fontSize: 40, color: "rgb(28 52 91 /36)" }} />
    </Box>
  );
};

export default Dropzone;
