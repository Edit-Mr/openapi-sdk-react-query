import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App.tsx";

import { configureSDK } from "@acme/core-sdk";

configureSDK({
	baseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000",
	getToken: () => localStorage.getItem("token") || "",
	withCredentials: false
});

const qc = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
	<React.StrictMode>
		<QueryClientProvider client={qc}>
			<App />
		</QueryClientProvider>
	</React.StrictMode>
);
