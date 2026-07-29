# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

#API usage
-npm run server
can bypass http://localhost:3000/api with proxy in vit.config.js

##API Endpoints
GET:
Movies List: http://localhost:3000/movies
Search by title: http://localhost:3000/movies?title_like=Inception
Filter by genre: http://localhost:3000/movies?genre=Sci-Fi
Filter by watched status: http://localhost:3000/movies?watched=true

POST:
Create Movie: http://localhost:3000/movies

PATCH
Update Movie: http://localhost:3000/movies/`${id}`

DELETE
Delete Movie: http://localhost:3000/movies/`${id}`
