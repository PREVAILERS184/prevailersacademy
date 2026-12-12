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

The enrollment, tutor, and support forms have Send buttons and client-side validation. They do not yet submit to a server; connect an enquiry service before using them to receive responses. Until then, a valid submission shows an on-page message that it was not sent.

## Add class photos

1. Place the image in `public/images/`.
2. Add its path, alt text, title, and caption to `src/app/gallery/photos.ts`.

The gallery page shows every image in that list. The home page uses a separate stock photograph so photos do not repeat across pages. Label stock photographs so they are not mistaken for academy class photos.

## Stock photograph sources

The additional website photos are from [Pexels](https://www.pexels.com/license/), whose license permits website use:

- Learner studying: [Samuel Egbe](https://www.pexels.com/photo/a-young-girl-studying-at-home-14011470/)
- Online teacher: [Katerina Holmes](https://www.pexels.com/photo/black-teacher-explaining-lesson-during-distance-learning-through-laptop-5905954/)
- Help page support worker: [Pavel Danilyuk](https://www.pexels.com/photo/a-woman-using-black-headphones-while-working-7658203/)
- Home learning preview: [Annushka Ahuja](https://www.pexels.com/photo/a-girl-studying-in-front-of-a-laptop-8055497/)
- Online learning banner: [Pavel Danilyuk](https://www.pexels.com/photo/a-teacher-using-a-laptop-on-her-desk-8423123/)
- Programs page: [Artem Podrez](https://www.pexels.com/photo/focused-woman-using-laptop-while-attending-online-webinar-4492189/)
- Enroll page: [Tima Miroshnichenko](https://www.pexels.com/photo/man-having-his-online-class-in-living-room-5702281/)
- Become a tutor page: [Antoni Shkraba](https://www.pexels.com/photo/woman-sitting-in-front-of-laptop-teaching-online-6266984/)

These are stock photos, not portraits of Prevailers staff or students. The four original class photos remain in the gallery.
