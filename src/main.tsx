import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import RootLayout from './root/RootLayout'
import AboutPage from './routes/AboutPage'
import SchedulePage from './routes/SchedulePage'
import GalleryPage from './routes/GalleryPage'
import ListenPage from './routes/ListenPage'
import ContactPage from './routes/ContactPage'


const router = createBrowserRouter([
{
path: '/',
element: <RootLayout />,
children: [
{ index: true, element: <AboutPage /> },
{ path: 'about', element: <AboutPage /> },
{ path: 'schedule', element: <SchedulePage /> },
{ path: 'gallery', element: <GalleryPage /> },
{ path: 'listen', element: <ListenPage /> },
{ path: 'contact', element: <ContactPage /> },
],
},
])


ReactDOM.createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>,
)