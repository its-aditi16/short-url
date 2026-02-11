const express = require('express');
const {connectToMongoDB} = require('./connect');
const urlRoute = require('./routes/url');
const URL = require('./models/url');
const app = express();
const port = 8001;
connectToMongoDB("mongodb://localhost:27017/shorturl").then(() => console.log('mongo db connected'))
app.use(express.json());
app.use("/url", urlRoute);
app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId,
    },{
        $push: {
            visitHist: {
                timestamp: Date.now(),
            },
        }
    })
    if(!entry) return res.status(404).json({error: "Short URL not found"})
    res.redirect(entry.redirectURL);
})
app.listen(port, () => console.log(`Server is running on port ${port}`));