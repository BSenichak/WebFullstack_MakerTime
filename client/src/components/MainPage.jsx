import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAudios, searchAudio, setAudio } from "../store/generalReducer";
import {
    Box,
    Card,
    CardHeader,
    CardMedia,
    CircularProgress,
    Grid,
    TextField,
} from "@mui/material";
import { useTranslation } from "react-i18next";
export default function MainPage() {
    let dispatch = useDispatch();
    let data = useSelector((state) => state.general.audios);
    let loading = useSelector((state) => state.general.loading);
    useEffect(() => {
        dispatch(getAudios());
    }, []);
    let { t } = useTranslation();
    return (
        <>
            <TextField
                label={t("search")}
                sx={{ marginY: 2 }}
                fullWidth
                onChange={(event) => dispatch(searchAudio(event.target.value))}
            />
            {loading ? (
                <Box
                    sx={{
                        minHeight: "80vh",
                        display: "grid",
                        placeItems: "center",
                    }}
                >
                    <CircularProgress />
                </Box>
            ) : (
                <Grid container sx={{ p: 3 }} spacing={2}>
                    {data.map((el) => (
                        <Grid
                            size={{ sm: 12, md: 4 }}
                            key={el.id}
                            onClick={() => dispatch(setAudio(el))}
                        >
                            <Card sx={{ cursor: "pointer" }}>
                                <CardMedia
                                    image={
                                        "http://localhost:3000/" + el.photo_url
                                    }
                                    sx={{ aspectRatio: "1/1" }}
                                />
                                <CardHeader title={el.name} />
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </>
    );
}
