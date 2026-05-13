import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAudios, setAudio } from "../store/generalReducer";
import {
    Box,
    Card,
    CardHeader,
    CardMedia,
    CircularProgress,
    Grid,
} from "@mui/material";
export default function MainPage() {
    let dispatch = useDispatch();
    let data = useSelector((state) => state.general.audios);
    let loading = useSelector((state) => state.general.loading);
    useEffect(() => {
        dispatch(getAudios());
    }, []);

    if (loading)
        return (
            <Box
                sx={{
                    minHeight: "80vh",
                    display: "grid",
                    placeItems: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );

    return (
        <Grid container sx={{ p: 3 }} spacing={2}>
            {data.map((el) => (
                <Grid
                    size={{ sm: 12, md: 4 }}
                    key={el.id}
                    onClick={() => dispatch(setAudio(el))}
                >
                    <Card sx={{ cursor: "pointer" }}>
                        <CardMedia
                            image={"http://localhost:3000/" + el.photo_url}
                            sx={{ aspectRatio: "1/1" }}
                        />
                        <CardHeader title={el.name} />
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}
