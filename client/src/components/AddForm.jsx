import { Button, Card, CardContent, TextField, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function AddForm() {
    let {t} = useTranslation()
    return (
        <Card sx={{mt: 2}}>
            <CardContent component={"form"} sx={{display: "flex", flexDirection: "column", gap: 1}}
                action="http://localhost:3000/upload"
                method="post"
                encType="multipart/form-data"
            >
                <Typography variant="h4">{t("upload_audio")}</Typography>
                <TextField label={t("name")} type="text" name="name" id="name" />

                <Typography variant="h5" component={"label"} htmlFor="image">{t("image")}</Typography>
                <input type="file" accept="image/*" name="image" id="image"/>

                <Typography variant="h5" component={"label"} htmlFor="audio">{t('audio')}</Typography>
                <input type="file" accept="audio/*" name="audio" id="audio"/>

                <Typography variant="h5" component={"label"} htmlFor="audio">{t("color")}</Typography>
                <input type="color" name="color" id="color"/>

                <TextField label={t("genre")} type="text" name="genre" id="genre"/>

                <Button variant="contained" type="submit">{t("add")}</Button>
            </CardContent>
        </Card>
    );
}
