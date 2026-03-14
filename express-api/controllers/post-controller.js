const prisma = require('../prisma/prisma-client');
const { post } = require('../routes');

const PostController = {
    createPost: async(req, res) => {
        const { content } = req.body;
        const authorId = req.user.userId;

        if(!content) {
            return res.status(400).json({error: 'ყველა ველის შევსება სავალდებულოა'})
        }

        try {
            const posts = await prisma.post.create({
                data: {
                    content,
                    authorId
                }
            })

            res.json(posts);
        } catch (error) {
            console.error('create post error', );
            res.status(500).json({error: 'internal server error'})
        }

    },
    getAllPosts: async(req, res) => {
        const userId = req.user.userId;

        try {
            const posts = await prisma.post.findMany({
                include: {
                    likes: true,
                    author: true,
                    comments: true,
                }, 
                orderBy: {
                    createAt: 'desc'
                }
            })

            const postWithLikeInfo = posts.map(post => ({
                ...post,
                likeByUser: post.likes.some(like => like.userId === userId)
            }))

            res.json(postWithLikeInfo);
        } catch (error) {
            console.error('Get All Post Error', error)
            res.status(500).json({error: 'Internal Server error'})
        }

    },
    getPostById: async(req, res) => {
        const { id } = req.params;
        const userId = req.user.userId;

        try {
            const post = await prisma.post.findUnique({
                where: {id},
                include: {
                    comments: {
                        include: {
                            user: true
                        }
                    },
                likes: true,
                author: true
                }
            })

            if(!post) {
                return res.status(404).json({error: 'პოსტი ვერ მოიძებნა'})
            }
            const postWithLikeInfo = {
                ...post,
                likedByUser: post.likes.some(like => like.userId === userId)
            }
            res.json(postWithLikeInfo);
        } catch (error) {
            console.error('get post by id error', error)
            res.status(500).json({error: 'internal server error'})
        }
    },
    deletePost: async(req, res) => {
        const { id } = req.params;
        const post = await prisma.post.findUnique({where: {id}})

        if(!post) {
            return res.status(404).json({error: 'პოსტი ვერ მოიძებნა'})
        }

        if(post.authorId !== req.user.userId) {
            return res.status(403).json({error: 'თქვენ არგაქვთ ამის უფლება'})
        }

try {
    const transaction = await prisma.$transaction([
        prisma.comment.deleteMany({
            where: { postId: id }
        }),

        prisma.like.deleteMany({
            where: { postId: id }
        }),

        prisma.post.delete({
            where: { id }
        })
    ]);

    res.json(transaction);
} catch (error) {
    console.error('delete post error', error);
    res.status(500).json({ error: 'internal server error' });
}

    }
}

module.exports = PostController;