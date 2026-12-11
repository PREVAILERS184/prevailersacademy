# Prevailers Academia Star Ltd

Website for Prevailers Academia Star Ltd, an online tutoring academy. Built with Next.js 16 and React 19.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` to check the production build.

## Pages

- `/` — home
- `/programs` — subjects and learning support
- `/online-learning` — the online tutoring experience
- `/gallery` — photos from live classes
- `/about` — academy and team
- `/enroll` — enrollment enquiry
- `/become-a-tutor` — tutor interest enquiry
- `/support` — help, feedback, and complaints

The enrollment, tutor, and support forms prepare an email in the visitor's email app. The visitor must send it there; the forms do not submit to a server.

## Add class photos

1. Place the image in `public/images/`.
2. Add its path, alt text, title, and caption to `src/app/gallery/photos.ts`.

The gallery page shows every image in that list, and the home page previews the first four. Label stock photographs so they are not mistaken for academy class photos.

## Stock photograph sources

The additional website photos are from [Pexels](https://www.pexels.com/license/), whose license permits website use:

- Home hero: [Annushka Ahuja](https://www.pexels.com/photo/a-girl-studying-in-front-of-a-laptop-8055497/)
- Learner studying: [Samuel Egbe](https://www.pexels.com/photo/a-young-girl-studying-at-home-14011470/)
- Online teacher: [Katerina Holmes](https://www.pexels.com/photo/black-teacher-explaining-lesson-during-distance-learning-through-laptop-5905954/)

These are stock photos, not portraits of Prevailers staff or students. The four original class photos remain in the gallery.
