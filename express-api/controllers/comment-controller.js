const prisma = require('../prisma/prisma-client');
const CommentController = {
    createComment: async (req, res) => {
        const {postId, content} = req.body;
        const userId = req.user.userId;

        if(!userId || !content) {
            return res.status(400).json({error: 'ყველა ველის შევსება სავალდებულოა'});
        }

        try {
            const comment = await prisma.comment.create({
                data: {
                    postId,
                    userId,
                    content
                }
            })

            res.json(comment);
        } catch (error) {
            console.error('Error Creating Comment', error)
            res.status(500).json({error: 'Internal Server Error'});
        }
    },
    DeleteComment: async (req, res) => {
        const {id} = req.params;
        const userId = req.user.userId;

        try {
            const comment = await prisma.comment.findUnique({ where: {id}});

            if(!comment) {
                return res.status(404).json({error: 'კომენტარი ვერ მოიძებნა'});
            }

            if(comment.userId !== userId) {
                return res.status(403).json({error: 'წვდომა არარის'});
            }

            await prisma.comment.delete({where: {id}})

            res.json(comment);
        } catch (error) {
            console.error('Error Deleteing Comment', error)
            res.status(500).json({error: 'Internal Server Error'});
        }
    }
};

module.exports = CommentController;