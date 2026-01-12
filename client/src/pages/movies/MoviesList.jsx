import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { colors } from "../../theme/colors";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MoviesPaginationList from "./MoviesPaginationList";
import { useDispatch } from "react-redux";
import { moviesActions } from "../../store/MoviesSlice";

const MoviesList = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const [data,setData] = useState([]);
    const dispatch = useDispatch();

    useEffect(()=>{
      getMovies();
    },[])

    const getMovies = async () => {
       try{
          const response = await axios.get("http://localhost:3000/movies", {
            headers: {
              'Authorization': `Bearer ${token}`,
            }
          });
          const data = response.data;
          setData(data);
          dispatch(moviesActions.addMovies(data));
          console.log("Fetched movies:", response);
         
        }catch(err){
          console.error("Error fetching movies:", err);
        }
      }
     
    const handleAddMovies = () => {
        console.log("Navigate to Add Movie page");
         navigate('/movies/create');
      
    }   
  

  return (
    <>
   {data.length ===0 ? ( <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        marginTop: "324px",
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontFamily: "Montserrat",
          fontWeight: 600,
          fontSize: "48px",
          lineHeight: "56px",
          letterSpacing: "0%",
          textAlign: "center",
          color: "#FFFFFF",
        }}
      >
        Your movie list is empty
      </Typography>
      <Button
        variant="contained"
        onClick={handleAddMovies}
        sx={{ color: "#FFFFFF", background: colors.primary , borderRadius: "10px", height : "56px", mt: 4}}
      >
        Add a new movie
      </Button>
    </Box>
   ) : (
    <MoviesPaginationList />
   )
}
    </>
  );};

export default MoviesList;
