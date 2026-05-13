import { Button, Card, CardContent, TextField, Typography } from "@mui/material";

export default function AddForm() {
    return (
        <Card sx={{mt: 2}}>
            <CardContent component={"form"} sx={{display: "flex", flexDirection: "column", gap: 1}}
                action="http://localhost:3000/upload"
                method="post"
                encType="multipart/form-data"
            >
                <Typography variant="h4">Upload audio</Typography>
                <TextField label={"Name"} type="text" name="name" id="name" />

                <Typography variant="h5" component={"label"} htmlFor="image">Image</Typography>
                <input type="file" accept="image/*" name="image" id="image"/>

                <Typography variant="h5" component={"label"} htmlFor="audio">Audio</Typography>
                <input type="file" accept="audio/*" name="audio" id="audio"/>

                <Button variant="contained" type="submit">add</Button>
            </CardContent>
        </Card>
    );
}
