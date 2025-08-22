import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import Router from "./router/Router";
import { defaultOptions } from "./configs/reactQueryConfig";
import Layout from "./layout/Layout";

import { ToastContainer } from "react-toastify";

const App = () => {
  const queryClient = new QueryClient({
    defaultOptions,
  });
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Router />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            closeOnClick
            rtl
            pauseOnHover
            theme="colored"
          />
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
