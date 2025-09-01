import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";

// export default [index("routes/home.tsx")] satisfies RouteConfig;


export default [
  // route("/", "routes/home.tsx"),
  index("routes/home.tsx"),
  route("/contact", "routes/contact/index.tsx"),
  route("/about", "routes/about/index.tsx"),
] satisfies RouteConfig;
