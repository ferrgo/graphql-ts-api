## Simple GraphQL API on node with tests

### Getting started
#### Building Docker
To build the docker image, run the following command in the terminal:

```bash
docker-buildx -t simple-graphql-api .
```

#### Running the docker container
To run the docker container, use the following command:

```bash
docker run -p 4000:4000 simple-graphql-api
```

#### Accessing the GraphQL API
Once the container is running, you can access the GraphQL API at `http://localhost:4000`.

#### Running tests
To run the tests, execute the following command in the terminal:

```bash
npm test:unit
```

