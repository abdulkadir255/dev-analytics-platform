const express = require("express");
const axios = require("axios");

const router = express.Router();

const github = axios.create({
    baseURL: "https://api.github.com",
    headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
    },
});

router.get("/repo/:owner/:repo", async (req, res) => {
    try {
        const { owner, repo } = req.params;

        const response = await github.get(`/repos/${owner}/${repo}`);

        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            success: false,
            message: error.response?.data?.message || error.message,
        });
    }
});

router.get("/languages/:owner/:repo", async (req, res) => {
    try {
        const { owner, repo } = req.params;

        const response = await github.get(`/repos/${owner}/${repo}/languages`);

        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            message: error.response?.data?.message || error.message,
        });
    }
});

router.get("/contributors/:owner/:repo", async (req, res) => {
    try {
        const { owner, repo } = req.params;

        const response = await github.get(`/repos/${owner}/${repo}/contributors`);

        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            message: error.response?.data?.message || error.message,
        });
    }
});


router.get("/search", async (req, res) => {
    const { q } = req.query;

    const response = await github.get(
        `/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc`
    );

    res.json(response.data);
});

router.get("/activity/:owner/:repo", async (req, res) => {
    try {
        const { owner, repo } = req.params;

        const response = await github.get(`/repos/${owner}/${repo}/stats/commit_activity`);

        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            message: error.response?.data?.message || error.message,
        });
    }
});

module.exports = router;