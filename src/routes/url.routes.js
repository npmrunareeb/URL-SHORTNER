import express from "express";
import urlModel from "../models/url.model.js";
import generateCodes from "../utils/genrateCodes.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                message: "URL not found"
            });
        }

        if (
            !url.startsWith("http://") &&
            !url.startsWith("https://")
        ) {
            return res.status(400).json({
                message: "Please enter a valid URL"
            });
        }

        if (url.length > 2048) {
            return res.status(400).json({
                message: "URL is too long"
            });
        }

        const shortCode = generateCodes();

        const newUrl = await urlModel.create({
            originalUrl: url,
            shortUrl: shortCode
        });

        return res.status(201).json({
            message: "URL shortened successfully",
            data: {
                originalUrl: newUrl.originalUrl,
                shortUrl: newUrl.shortUrl
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
});
router.get("/", async (req, res) =>{
    const urls = await urlModel.find()

    return res.status(200).json({
        message:"urls fetched successfully",
        data:{
            urls
        }
    })
})
 
 
export default router;
