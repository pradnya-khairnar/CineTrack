import { createLazyFileRoute } from "@tanstack/react-router";
import Watchlist from "../pages/Watchlist";
import ErrorBoundary from "../components/ErrorBoundary";

const WatchlistErrorWrapper = (props) => (
  <ErrorBoundary>
    <Watchlist {...props} />
  </ErrorBoundary>
);
export const Route = createLazyFileRoute("/watchlist")({
  component: WatchlistErrorWrapper,
});
