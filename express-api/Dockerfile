# რომელ ვერსიასაც ვიყენებთ 22 და ლინუქისის ვერსია alpine
FROM node:22.12.0-alpine

# ადგილი სადაც რეპოზიცია ინახება
WORKDIR /app

#პაკეტჯს ის და პაკეტჯსლოქის კოპირება
COPY package*.json ./

# ვაყენებთ კომპონენტებს
RUN npm install 

#ვაკოპორებთ აპლიკაციას კონტეინერში
COPY . .

#ვაყენებთ პრისმას
RUN npm install -g prisma

#ვაგენერირებთ პრისმას
RUN npx prisma generate

#ვაკოპირებთ პრისმა სქემას
COPY prisma/schema.prisma ./prisma/

#პორტი
EXPOSE 3000

#სერვერი ჩართვა/გაშვება
CMD [ "npm", "start" ]
