# Ram Leliza — personal portfolio

Next.js App Router. Deploys to Vercel with no configuration.

## Patakbuhin sa VS Code

```
npm install
npm run dev
```

Buksan ang http://localhost:3000

## I-deploy sa Vercel

1. Gumawa ng BAGONG empty repo sa github.com — walang README, walang .gitignore.
2. Sa terminal (CMD, hindi PowerShell):

```
git init
git add .
git commit -m "personal portfolio"
git branch -M main
git remote add origin https://github.com/Ram01724/PANGALAN-NG-REPO.git
git push -u origin main
```

3. vercel.com -> Add New -> Project -> Import ang repo -> Deploy.
   Awtomatikong matutukoy na Next.js. Walang babaguhin.

4. Settings -> Deployment Protection -> Vercel Authentication -> **Disabled**.
   Kung naka-on ito, login screen ang makikita ng employer.

## Saan ang mga laman

| Ano | Saan |
| --- | --- |
| LAHAT ng teksto, numero, link | `data/ram.js` |
| Larawan mo | `public/rammy.jpg` |
| Kulay, font, spacing | `app/globals.css` (tokens sa itaas) |
| Pagkakasunod ng sections | `app/page.jsx` |

Karaniwan, `data/ram.js` lang ang kailangan mong buksan.

## Kulang pa

- `linkedin` at `linkedinLabel` sa `data/ram.js` — blangko pa
- `public/rammy.jpg` — palitan ng totoong larawan mo

## Para mag-update

```
git add .
git commit -m "ano ang binago"
git push
```

Mga isang minuto, live na.
