import { useEffect, useState } from "react";
import "./style.scss"
export default function App() {
    let [data, setData] = useState([])
    useEffect(() => {
        fetch("http://localhost:3000/audios")
            .then((res) => res.json())
            .then((setData));
    }, []);
    return (
        <div>
            <form action="http://localhost:3000/upload" method="post" encType="multipart/form-data" >
            <h1>Upload audio</h1>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id="name"/>

                <label htmlFor="image">Image</label>
                <input type="file" accept="image/*" name="image" id="image"/>

                <label htmlFor="audio">audio</label>
                <input type="file" accept="audio/*" name="audio" id="audio"/>

                <button type="submit">add</button>
            </form>
            <ul>
                {data.map((el)=>(<li>
                    {el.name}
                    <img src={"http://localhost:3000/" + el.photo_url}/>
                    <audio src={"http://localhost:3000/audio/" + el.id} controls/>
                </li>))}
            </ul>
        </div>
    );
}
