const UserController = require('./user-controller');
const PostController = require('./post-controller');
const CommentController = require('./comment-controller');
const LikeController = require('./like-controller');
const followController = require('./follow-controller');

module.exports = {
    UserController,
    PostController,
    CommentController,
    LikeController,
    followController
}