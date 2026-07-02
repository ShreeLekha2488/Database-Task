const express = require("express");

const router = express.Router();

const Post = require("../models/Post");

const {
    getPostById
} = require("../controllers/postController");


// GET ALL POSTS

router.get("/getPosts", async (req, res) => {

    try {

        const posts = await Post.find();

        res.status(200).json(posts);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});


// ADD POST

router.post("/addPosts", async (req, res) => {

    try {

        const newPost = new Post({

            title: req.body.title,

            content: req.body.content

        });

        const savedPost = await newPost.save();

        res.status(201).json(savedPost);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});


// DELETE POST

router.delete("/delPosts/:id", async (req, res) => {

    try {

        await Post.findByIdAndDelete(req.params.id);

        res.json({

            message: "Post Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});


// UPDATE POST

router.patch("/post/:id", async (req, res) => {

    try {

        const updatedPost = await Post.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true

            }

        );

        res.json(updatedPost);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});

module.exports = router;