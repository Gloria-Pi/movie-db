import FavMoviesList from "../components/FavMoviesList/FavMoviesList";

export default function FavouritesPage() {
  return (
    <section className="FavouritesPage">
      <h2 className=" text-zinc-200 text-3xl mb-5">
        Here comes the favourites!
      </h2>
      <FavMoviesList />
    </section>
  );
}
