# Neelima Bhupati – Portfolio

My personal portfolio as a fullstack developer, built with Angular. It introduces me, my skills and three of my projects, and has a contact form.

## Features

- **Two languages:** German and English, and the site remembers your choice
- **Responsive:** made for phones, tablets and desktops
- **Project pages:** a page for each project with details, a live demo and the source code
- **Contact form:** checks the input and shows whether the message was sent
- **Hand-drawn look:** torn paper, stickers and animated drawings in the menu

## Projects

| Project | What it is | Built with | Links |
|---|---|---|---|
| Join | Task and contact manager with a drag-and-drop board (group project) | Angular, TypeScript, Supabase | [Demo](https://join-3327.developerakademie.net) · [Code](https://github.com/neelimabhupati/join) |
| Sharkie | Underwater game with a final boss | JavaScript (object-oriented) | [Demo](https://neelimaranibhupati.developerakademie.net/Sharkie_Game/) · [Code](https://github.com/neelimabhupati/Sharkie_Game) |
| Pokédex | Browse Pokémon and see their details | JavaScript, REST API | [Demo](https://neelimaranibhupati.developerakademie.net/Pokedex/) · [Code](https://github.com/neelimabhupati/Pokedex) |

## Technologies

- Angular 22 and TypeScript
- SCSS
- ngx-translate for the two languages
- PHP for sending the contact form

## Run it locally

You need [Node.js](https://nodejs.org/) and npm.

```bash
git clone https://github.com/neelimabhupati/my-portfolio.git
cd my-portfolio
npm install
npm start
```

The site opens at `http://localhost:4200/`.

To try the contact form, you also need [PHP](https://www.php.net/). Start it in a second terminal:

```bash
php -S localhost:8000 -t backend
```

Emails are only sent if PHP can send mail on your computer. Otherwise the form shows an error message.

## Build

```bash
npm run build
```

The finished site is in the `dist/` folder.

## Folder structure

```
backend/                          PHP script for the contact form
public/                           images, icons, fonts and translations
src/app/
├── main-content-homepage/        sections of the home page
├── main-content-sub-detailpage/  project pages
├── legalnotice/                  legal notice
└── shared/                       header, footer and other shared parts
```

## Contact

[LinkedIn](https://www.linkedin.com/in/neelima-bhupati/) · [GitHub](https://github.com/neelimabhupati)
