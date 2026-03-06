***Lab 6.1 — Multi-Page App
Бұл бөлімде React Router v6 қолданылып, көпбеттік Student Portal қосымшасы жасалды.
Қолданылғандар:
createBrowserRouter
RouterProvider
Layout + Outlet
Link (a емес)
404 NotFound беті

Маршруттар:
/ — Home
/courses — Courses
/about — About
* — NotFound

Навигация толық client-side режимде жұмыс істейді (reload болмайды).


***Lab 6.2 — Dynamic Routes & Query Params
Қосымша кеңейтілді:
/courses/:id dynamic route
useParams арқылы id алу
useLoaderData арқылы курс мәліметін жүктеу
Қате ID үшін errorElement
useSearchParams арқылы ?sort=asc|desc сұрыптау

Мысал URL:
/courses/1
/courses?sort=desc

Техникалық талаптар
 -TypeScript strict mode
 -Zero any
 -Барлық файлдар .tsx
 -Routing дұрыс жұмыс істейді

**Қосу үшін:

npm install
npm run dev