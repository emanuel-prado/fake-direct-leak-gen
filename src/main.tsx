import { render } from "solid-js/web";
import App from "./app/App";
import "./styles/theme.css";
import "./styles/global.css";

const root = document.getElementById("root");

if (!root) throw new Error("Missing #root element");

render(() => <App />, root);
