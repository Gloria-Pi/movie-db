import { createBrowserRouter } from "react-router";
import App from "../App";
import ErrorPage from "../pages/ErrorPage";
import MoviesPage from "../pages/MoviesPage";
import SeriesPage from "../pages/SeriesPage";
import AccountPage from "../pages/AccountPage";
import HomePage from "../pages/HomePage";
import FavouritesPage from "../pages/FavouritesPage";
import DetailsPage from "../pages/DetailsPage/DetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: HomePage },
      { path: "home", Component: HomePage },
      { path: "movies", Component: MoviesPage },
      { path: "series", Component: SeriesPage },
      { path: "user", Component: AccountPage },
      { path: "favs", Component: FavouritesPage },
      { path: "details/:id", Component: DetailsPage },
    ],
  },
  {
    path: "*",
    Component: ErrorPage,
  },
]);

export const ROUTES = [
  {
    path: "/",
    text: "Home",
  },
  {
    path: "/movies",
    text: "Movies",
  },
  {
    path: "/series",
    text: "TV Series",
  },
  {
    path: "/user",
    text: "Account",
  },
];
