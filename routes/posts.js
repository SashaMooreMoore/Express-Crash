import express from "express";
import { getPosts, getPost, updatePost, deletePost, createPost } from "../controllers/postController.js";

const router = express.Router();

//get all posts 
router.get('/', getPosts)

//get post
router.get('/:id', getPost)

//Create new post
router.post('/', createPost)

// Update post
router.put('/:id', updatePost)

// Delete post
router.delete('/:id', deletePost)

export default router;