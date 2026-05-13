import "./style.scss";
import { Link, Route, Routes } from "react-router";
import AddForm from "./components/AddForm";
import MainPage from "./components/MainPage";
import { useState } from "react";
import { AppBar, Box, Container, Typography } from "@mui/material";
import { useSelector } from "react-redux";
export default function App() {
    let audio = useSelector(state=>state.general.audio)
    return (
        <>
            <AppBar position="static">
                <Container
                    sx={{ display: "flex", justifyContent: "space-between" }}
                >
                    <Typography variant="h4" sx={{ p: 2 }}>
                        Spoty
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                        <Link
                            to={"/"}
                            style={{
                                textDecoration: "none",
                                color: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            <Typography variant="h5">Main</Typography>
                        </Link>
                        <Link
                            to={"/add"}
                            style={{
                                textDecoration: "none",
                                color: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            <Typography variant="h5">Add</Typography>
                        </Link>
                    </Box>
                </Container>
            </AppBar>
            <Container>
                <Routes>
                    <Route path="/add" element={<AddForm />} />
                    <Route
                        path="/"
                        element={<MainPage />}
                    />
                </Routes>
            </Container>
            {!!audio && (
                <AppBar position="fixed" sx={{ bottom: 0, top: "auto", p: 1 }}>
                    <Container
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                    >
                        <Typography variant="h6">{audio.name}</Typography>
                        <audio
                            src={"http://localhost:3000/audio/" + audio.id}
                            controls
                        ></audio>
                    </Container>
                </AppBar>
            )}
        </>
    );
}
