import { Box, Button, Grid, Typography, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { colors } from "../../theme/colors";

const MoviesPaginationList = () => {
  const moviesData = useSelector((state) => state.movies.movies);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:3000/movies", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        dispatch({
          type: "movies/setMovies",
          payload: response.data,
        });
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, [dispatch]);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  // Sort movies by creation date (newest first)
  const sortedMovies = [...moviesData].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateB - dateA;
  });
  
  const paginatedMovies = sortedMovies.slice(startIndex, endIndex);
  const totalPages = Math.ceil(sortedMovies.length / itemsPerPage);

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 6,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography
            variant="h2"
            height="56px"
            sx={{
              fontFamily: "Montserrat",
              fontWeight: 600,
              fontSize: {
                xs: "22px",
                sm: "32px",
              },
              lineHeight: "56px",
              letterSpacing: "0%",
              textAlign: "center",
              color: "#FFFFFF",
            }}
          >
            My movies
          </Typography>
          <IconButton
            onClick={() => navigate("/movies/create")}
            sx={{ color: "#fff", border: "1px solid #fff" }}
          >
            <AddIcon />
          </IconButton>
        </Box>

        <Button
          onClick={logoutHandler}
          sx={{
            color: "#FFFFFF",
            fontFamily: "Montserrat",
            fontSize: "16px",
            fontWeight: 700,
            lineHeight: "24px",
            letterSpacing: "0%",
            textTransform: "none",

            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          Logout <LogoutIcon />
        </Button>
      </Box>
      <Grid container spacing={4}>
        {paginatedMovies.map((movie, index) => (
          <Grid size={{ xs: 6, sm: 3 }} key={index}>
            <Box
              sx={{
                backgroundColor: colors.card,
                borderRadius: "12px",
                overflow: "hidden",
                height: "100%",
                width: "100%",
              }}
                onClick={() => navigate(`/movies/edit/${movie.id}`)}
            >
              {/* IMAGE */}
              <Box
                component="img"
                src={movie.image}
                alt={movie.title}
                sx={{
                  width: "100%",
                  height: "160px", 
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />

              {/* TEXT */}
              <Box sx={{ p: 1.5 }}>
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "16px",
                    display: "flex",
                    alignItems: "left",
                    ml: 1,
                  }}
                >
                  {movie.title}
                </Typography>
                <Typography
                  sx={{
                    color: "#B0C7CE",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "left",
                    ml: 1,
                    mb: 1,
                  }}
                >
                  {movie.publishYear}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* PAGINATION */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 6,
        }}
      >
        <Button
          // disabled={page === 1}
          onClick={() => setPage(page - 1)}
          sx={{ color: page === 1 ? "#a4a4a4" : "#fff" }}
        >
          Prev
        </Button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <Button
            key={num}
            onClick={() => setPage(num)}
            sx={{
              minWidth: "32px",
              color: "#fff",
              backgroundColor: page === num ? "#2ECC71" : "transparent",
            }}
          >
            {num}
          </Button>
        ))}

        <Button
          // disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          sx={{ color: page === totalPages ? "#a4a4a4" : "#fff" }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default MoviesPaginationList;
