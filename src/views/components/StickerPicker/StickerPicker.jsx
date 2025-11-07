// StickerPicker.jsx
import React from "react";
import PropTypes from "prop-types";
// import image from "./stickers/cute.webp"
import { Grid } from "@giphy/react-components";
import { GiphyFetch } from "@giphy/js-fetch-api";

const gf = new GiphyFetch("Xpq65DdPjzk1FhKAF56kfZcCvXSU0On1");
const StickerPicker = ({ onSelect }) => {
    const fetchGifs = (offset) => gf.trending({ offset, limit: 10 });
    return (
        <div style={{ width: 300, height: 400, overflowY: "auto", overflowX: "hidden" }}>
            <Grid
                fetchGifs={fetchGifs}
                columns={3}
                width={300}
                gutter={6}
                onGifClick={(gif, e) => {
                    e.preventDefault();
                    onSelect(gif.images.original.url);
                    console.log("Selected GIF URL:", gif.images.original.url);
                }}
            />
        </div>
    );
};

StickerPicker.propTypes = {
    onSelect: PropTypes.func.isRequired, // Function to handle sticker selection
};
export default StickerPicker;