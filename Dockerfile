FROM node:lts-alpine

WORKDIR /app

RUN echo "we are here"

EXPOSE 4000

CMD ["node","-v"]
