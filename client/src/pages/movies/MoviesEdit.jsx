import { Box, Typography, TextField, Button } from "@mui/material";
import { useRef, useState, useEffect } from "react";
import { colors } from "../../theme/colors";
import { useNavigate, useParams } from "react-router-dom";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import axios from "axios";

const MoviesEdit = () => {
  const { id } = useParams();
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState("");
  const [publishingYear, setPublishingYear] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchMovieData();
    }
  }, [id]);

  const fetchMovieData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`http://localhost:3000/movies/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const movie = response.data;
      setTitle(movie.title);
      setPublishingYear(movie.publishYear);
      setImagePreview(movie.image);
    } catch (error) {
      console.error("Error fetching movie:", error);
      alert("Error fetching movie data");
    }
  };

  const validateFile = (file) => {
    
    if (file.size > MAX_FILE_SIZE) {
      setError(`File size must be less than 5MB. Your file is ${(file.size / 1024 / 1024).toFixed(2)}MB`);
      return false;
    }

   
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file");
      return false;
    }

    setError("");
    return true;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!validateFile(file)) {
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (!validateFile(file)) {
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result;
        const img = new Image();
        img.src = result;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxWidth = 500;
          const maxHeight = 500;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d").drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleMovieEditHandler = async (e) => {
    e.preventDefault();

    if (!title || !publishingYear) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      let imageData = imagePreview;

     
      if (imageFile) {
        imageData = await convertToBase64(imageFile);
      }

      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `http://localhost:3000/movies/${id}`,
        {
          title,
          publishYear: parseInt(publishingYear),
          image: imageData,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Movie updated successfully!");
      navigate("/movies");
    } catch (error) {
      console.error("Error:", error);
      alert("Error updating movie");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        px: { xs: 2, md: 10 },
        py: 6,
      }}
    >
      {/* Title */}
      <Typography
        sx={{
          color: "#fff",
          fontSize: { xs: 24, md: 32 },
          fontWeight: 600,
          mb: 4,
          fontFamily: "Montserrat",
          display: "flex",
        }}
      >
        {id ? "Edit" : "Create a new movie"}
      </Typography>
      {/* Error Message */}
      {error && (
        <Box
          sx={{
            backgroundColor: "#ff5252",
            color: "#fff",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontSize: "14px",
          }}
        >
          {error}
        </Box>
      )}
      {/* Content */}
      <Box
        component="form"
        onSubmit={handleMovieEditHandler}
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 4,
          alignItems: "normal",
        }}
      >
        {/* Form Section */}
        <Box
          sx={{
            width: { xs: "100%", md: 320 },
            order: { xs: 1, md: 2 },
          }}
        >
          <TextField
            fullWidth
            placeholder="Title"
            variant="filled"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            InputProps={{ disableUnderline: true }}
            sx={{
              mb: 2,
              backgroundColor: colors.input,
              borderRadius: 1,
              input: { color: "#fff" },
            }}
          />

          <TextField
            fullWidth
            placeholder="Publishing year"
            variant="filled"
            value={publishingYear}
            onChange={(e) => setPublishingYear(e.target.value)}
            InputProps={{ disableUnderline: true }}
            sx={{
              mb: 3,
              width: {
                sm : "200px",
              },
              display: "flex",
              alignItems: "center",
              backgroundColor: colors.input,
              borderRadius: 1,
              input: { color: "#fff" },
            }}
          />

          {/* Buttons */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate("/movies")}
              sx={{
                color: "#fff",
                borderColor: "#fff",
                textTransform: "none",
              }}
            >
              Cancel
            </Button>

            <Button
              fullWidth
              variant="contained"
              type="submit"
              disabled={loading}
              sx={{
                backgroundColor: colors.primary,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: colors.primary,
                },
              }}
            >
              {loading ? "Submitting..." : "Submit"}
            </Button>
          </Box>
        </Box>

        {/* Image Upload Box */}
        <Box
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          sx={{
            width: { xs: "100%", md: 300 },
            height: { xs: 260, md: 350 },
            border: "2px dashed #FFFFFF",
            borderRadius: "10px",
            cursor: "pointer",
            order: { xs: 2, md: 1 },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            backgroundColor: colors.input,
          }}
        >
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="preview"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <Box sx={{ textAlign: "center", color: "#B0C4CC" }}>
              <FileDownloadIcon sx={{ fontSize: 40, color: "#B0C4CC" }} />
              {/* <Typography fontSize={18}>⬇</Typography> */}
              <Typography fontSize={14}>Upload an image here</Typography>
            </Box>
          )}

          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept="image/*"
            onChange={handleFileChange}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default MoviesEdit;
