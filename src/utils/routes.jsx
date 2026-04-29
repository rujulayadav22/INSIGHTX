import Market from "../components/Market";
import MarketDetails from "../components/MarketDetails";

const routes = [
  { path: "/", element: <Market /> },
  { path: "/market", element: <MarketDetails /> },
];

export default routes;