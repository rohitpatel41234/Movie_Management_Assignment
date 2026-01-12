import { Box } from '@mui/material';
import React from 'react'
import { colors } from '../../theme/colors';
import Waves from './svg/Waves';

export const AppLayout = ({ children }) => {

    return (
         <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#0F2A34",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Page Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          flex: 1,
        }}
      >
        {children}
      </Box>

      {/* Waves */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          marginTop: "auto",
          overflow: "hidden",
        }}
      >
        <Waves />
      </Box>
    </Box>
  );
}
