import {
  createRootRoute,
  createRoute,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Header from "../components/Header";
import WatchlistProvider from "../context/WatchlistProvider";
import Home from "../pages/Home";

const RouteLayout = () => (
  <div className="RouteContainer">
    <WatchlistProvider>
      <Header />
      <Outlet />
    </WatchlistProvider>
    <TanStackRouterDevtools />
    <ReactQueryDevtools />
  </div>
);

const RouteNotFound = () => (
  <>
    <h3 className="text-red-600">
      Page not found,{" "}
      <Link to={"/"} className="underline">
        click here
      </Link>{" "}
      to go to home page..
    </h3>
  </>
);

export const Route = createRootRoute({
  component: RouteLayout,
  // children: [childRoute], used or sub-routes
  notFoundComponent: RouteNotFound,
});

// ChildRoute or SubRoute configuration
// const childRoute = createRoute({
//   getParentRoute:()=> Route,
//   path:'childComponent',
//   component:ChildComponent
// })
