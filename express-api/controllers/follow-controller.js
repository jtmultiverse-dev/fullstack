const prisma = require('../prisma/prisma-client');

const followController = {
    followUser: async (req, res) => {
        const { followingId } = req.body;
        const userId = req.user.userId;

        if (followingId === userId) {
            return res.status(500).json({ error: 'თქვენ საკუთარი თავის გამოწერა არ შეგიძლიათ' })
        }

        try {
            const existingSubscription = await prisma.follows.findFirst({
                where: {
                    AND: [
                        { followerId: userId },
                        { followingId },
                    ]
                }
            })

            if (existingSubscription) {
                return res.status(400).json({ error: 'უკვე გამოწერილია' })
            }

            await prisma.follows.create({
                data: {
                    followerId: userId,
                    followingId: followingId,
                }
            })

            res.status(201).json({ message: 'წარმატებით გამოიწერა' })
        } catch (error) {
            console.error('follow error', error);
            return res.status(500).json({ error: 'internal server error' })
        }
    },
    unfollowUser: async (req, res) => {
        const { followingId } = req.body;
        const userId = req.user.userId;

        try {
            const follows = await prisma.follows.findFirst({
                where: {
                    AND: [
                        { followerId: userId },
                        { followingId }
                    ]
                }
            })

            if (!follows) {
                return res.status(404).json({ error: 'ამ მომხმარებელზე არხართ გამოწერილი' })
            }

            await prisma.follows.delete({
                where: { id: follows.id }
            })
            res.status(201).json({ message: 'წარმატებით გააუქმეთ გამოწერა' })

        } catch (error) {
            console.error('unfollow error', error);
            return res.status(500).json({ error: 'internal server error' })
        }
    }
}

module.exports = followController;