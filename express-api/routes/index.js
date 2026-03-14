const express = require('express');
const router = express.Router();
const multer = require('multer');
const { UserController, PostController, CommentController, LikeController, followController } = require('../controllers');
const authenticateToken = require('../middleware/auth');
const uploadDestination = 'uploads';

// sad inaxeba failebi
const storage = multer.diskStorage({
    destination: uploadDestination,
    filename:  function(req, file, cb) {
        cb(null, file.originalname)
    }
});

const uploads = multer({storage: storage}) 


//იუზერის როუტები
router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.get('/current', authenticateToken, UserController.current)
router.get('/users/:id', authenticateToken, UserController.getUserById)
router.put('/users/:id', authenticateToken, UserController.updateUser)

//პოსტების როუტები
router.post('/posts', authenticateToken, PostController.createPost)
router.get('/posts', authenticateToken, PostController.getAllPosts)
router.get('/posts/:id', authenticateToken, PostController.getPostById)
router.delete('/posts/:id', authenticateToken, PostController.deletePost)

//კომენტარების როუტები
router.post('/comments', authenticateToken, CommentController.createComment)
router.delete('/comments/:id', authenticateToken, CommentController.DeleteComment)

//ლაიქების როუები
router.post('/likes', authenticateToken, LikeController.likePost)
router.delete('/likes/:id', authenticateToken, LikeController.unLikePost)

//გამოწერის როუები
router.post('/follow', authenticateToken, followController.followUser)
router.delete('/unfollow/:id', authenticateToken, followController.unfollowUser)

module.exports = router;