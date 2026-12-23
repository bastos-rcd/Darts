# Darts

Dart scoring application by MOBIX

## Tech stack

- **Frontend** : [Vite](https://vite.dev/) + [React](https://react.dev/) (PWA)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Backend** : [Fastify](https://fastify.dev/) + [Prisma](https://www.prisma.io/) + [PostgreSQL](https://www.postgresql.org/)

## Design

### Color palette

#### Brand

| Name   | Color   |
| ------ | ------- |
| Purple | #8564ff |
| Dark   | #110923 |
| Pastel | #cbcaed |
| Yellow | #ffc774 |
| Orange | #ff621d |
| Pink   | #ffb8d8 |

#### Functional

| Name    | Color   |
| ------- | ------- |
| Info    | #4cc3ff |
| Success | #3ddc97 |
| Error   | #ff4d5e |

### Logo

- `logo.svg`

![logo](apps/web/public/logo.svg)

### Typography

**Single typeface** : [Arimo](https://fonts.google.com/specimen/Arimo) (Google Fonts, open license).

## Quick start

1. Clone repository

   ```bash
   git clone https://github.com/bastos-rcd/Darts.git
   cd Darts
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Write your environment variables into `.env` file

   ```
   cp apps/api/.env.example apps/api/.env
   ```

4. Start and setup up the database

   ```bash
   npm run db:up
   npm run db:setup
   ```

5. Run the app

   ```bash
   npm run dev
   ```

- APP : http://localhost:5173
- API : http://localhost:3000/api

## License

This project is licensed under the [MIT License](LICENSE).
