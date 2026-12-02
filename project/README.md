# Marzia Rahman Portfolio

The project contains two runnable versions of the portfolio:

- `index.php` and the `admin/`, `api/`, `assets/`, and `config/` folders are the XAMPP PHP/MySQL version and are placed at the project root for Apache.
- `src/`, `index.html`, `server.ts`, and `vite.config.ts` are the React/Vite version with its Express API.
- `xampp-php-mysql/` retains the original PHP bundle as supplied.

## Run with XAMPP

1. Start **Apache** and **MySQL** in the XAMPP Control Panel.
2. In `http://localhost/phpmyadmin`, import `database.sql`. It creates and seeds the `marzia_portfolio` database.
3. Open `http://localhost/website/project/`.
4. To create the first admin account, open `http://localhost/website/project/admin/setup_admin.php`. Choose your own username and password; setup locks after the account is created.

The PHP app uses XAMPP's default MySQL connection (`127.0.0.1`, user `root`, empty password). If your MySQL credentials differ, update `config/db.php` or set the corresponding `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS` environment variables.

## Run the React/Vite version

Install Node.js 20.19+ (or 22.12+), then run these commands from this folder:

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. This starts the Express API and the Vite development server; portfolio data is stored in `data/portfolio.json`. To create the static frontend bundle, run `npm run build`.

## Source files

The requested `project portfolio` folder was not present when this project was assembled. The available generated source was in the sibling `project_prompt` folder and was copied here; that source folder has been left unchanged.
