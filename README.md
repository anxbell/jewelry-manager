# Overview

This is a Jewelry CRUD application. I developed an API for managing a jewelry collection using TypeScript. This software demonstrates the application of CRUD applications (Create, Read, Update, Delete). The project is sectioned for easier understanding. Jewelry includes properties such as id, name, description, material, price, and items "inStock". This project shows the advantages of using TS for type safety. 

The purpose of this software is to practice my understanding of CRUD and strengthen my knowledge of TypeScript and backend development. Building this project, which is a fully functional API, helped me to learn more about writing automated tests, requests, and error handling. This project helped me to use good principles to achieve a maintainable and scalable project. Also, it helped me to structure a backend project properly. The main goals are to deepen my knowledge of TS and RESTful API design. 

[Jewelry API Demo Video](https://www.youtube.com/watch?v=joTrGEAxplg)

# Development Environment

I used VSCode as code editor. Node.js as runtime enviroment and npm to manage the dependencies. I used nodemon to automatically restart the server when I did changes, which is more efficient while developing features and testing. I used jest to write and run unit tests and supertest to test the endpoints.  

The app was developed using TypeScript 
Express – to create the RESTful API for the CRUD operations.
Jest – for unit testing the API functions.
Supertest – to test HTTP requests to the API endpoints.
Nodemon – to run the server in development mode with automatic reloads.

# Useful Websites

- [Swagger Installation](https://swagger.io/docs/open-source-tools/swagger-ui/usage/installation/)
- [NodeJS RESTful API Testing With Jest and Supertest](https://medium.com/@palrajesh/nodejs-restful-api-testing-with-jest-and-supertest-490d636fe71)
- [Best practices for RESTful web API design](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)
- [Node.js TypeScript - w3schools](https://www.w3schools.com/nodejs/nodejs_typescript.asp)

# Future Work

Some upcoming features:

- Add connection to MongoDB
- Implement the code needed in order to connect to a DB (moongose approach)
- Connect the backend to an already existing Frontend that matches the jewlery
- More endpoints in order to fullfil the page requirements 
- Add more testing, OAuth, and dotenv