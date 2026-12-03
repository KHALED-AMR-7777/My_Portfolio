# Hey there, I'm Khaled Amr 👋

**CS & AI Student @ Cairo University · Front-End Developer · Problem Solver 💻**

## 🚀 About Me

<img align="right" src="https://c.tenor.com/_DOBjnGspYAAAAAM/code-coding.gif" width="200" alt="Coding GIF"/>

I am a Computer Science & AI student with a huge passion for full-stack development and problem-solving. <br/>
And while actively training for the **ICPC** (Competitive Programming) using C++.  My ultimate goal is to write clean, scalable code and become a top-tier Software Engineer.

<p align="center">
    <img src="https://readme-typing-svg.herokuapp.com/?lines=Front-End+Developer;Competitive+Programmer;CS+%26+AI+Student&font=Fira+Code&size=30&weight=800&center=true&width=600&height=60&color=00ff66&vCenter=true" alt="Typing Animation" />
</p>

<br clear="right"/>

## 🔧 My Tech Stack  

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwind-css&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![C++](https://img.shields.io/badge/C++-00599C?logo=c%2B%2B&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)

<br/>

## 🔗 Connect with Me

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/khaledamrsakr/)
[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100070748030119&mibextid=ZbWKwL)

</div>

# Khaled Amr — portfolio site

Live site: **https://khaled-amr.vercel.app**

A single-page, hand-coded portfolio. No build step, no dependencies, no framework.

```
index.html
assets/styles.css
assets/main.js
assets/tabibak.png
assets/Khaled_CV.pdf
```

## What's in it

- Light / dark theme toggle (saved in localStorage)
- English / Arabic toggle with full RTL layout
- CV download button (`assets/Khaled_CV.pdf`)
- Project cards: Tabibak, Vole Machine Simulator, MSP tasks
- Responsive from 320px up; check at 390px and 1280px after edits

## Deploy

Already deployed on Vercel (project `khaled-amr`, team `khaled-amr1`).

To redeploy after edits:

1. `vercel --prod`, or
2. Push to GitHub and import the repo at https://vercel.com/new (framework preset: **Other**, no build command, no output directory), or
3. Drag the folder onto https://vercel.com/new

## Editing

- Text, links, both languages: `index.html` (look for `data-i18n` keys) and the `AR` dictionary in `assets/main.js`
- Colours, spacing, fonts: the `:root` variables at the top of `assets/styles.css`
  (`--paper`, `--ink`, `--accent` change the whole look)
- Theme logic: top of `assets/main.js`

## Custom domain

Vercel → Project → Settings → Domains. A `.vercel.app` subdomain is free; a custom
domain needs buying one (e.g. `khaledamr.dev`).
